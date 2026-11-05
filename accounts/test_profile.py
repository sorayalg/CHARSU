from io import BytesIO
from tempfile import TemporaryDirectory

from django.contrib.auth import get_user_model
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import Client, TestCase, override_settings
from django.urls import reverse
from PIL import Image


def photo_upload(name='portrait.png', size=(1200, 900), extra=b''):
    output = BytesIO()
    Image.new('RGB', size, 'orange').save(output, format='PNG')
    return SimpleUploadedFile(name, output.getvalue() + extra, content_type='image/png')


class ProfileEditingTests(TestCase):
    def setUp(self):
        media = TemporaryDirectory()
        self.addCleanup(media.cleanup)
        self.enterContext(override_settings(MEDIA_ROOT=media.name))
        self.user = get_user_model().objects.create_user(
            username='profile-owner', first_name='Sara', email='sara@example.com',
        )
        self.other = get_user_model().objects.create_user(username='another-shopper')
        self.client.force_login(self.user)
        self.url = reverse('account_profile')

    def details(self, **changes):
        return dict(first_name='Sarah', last_name='Ahmadi', phone='+98 (912) 123-4567',
                    country='Iran', city='Tehran', address='12 Example Street',
                    postal_code='1234567890', **changes)

    def test_anonymous_cannot_read_or_update_a_profile(self):
        self.client.logout()
        for response in (self.client.get(self.url), self.client.post(self.url, {'first_name': 'Changed'})):
            self.assertEqual(response.status_code, 302)
            self.assertIn('next=', response.url)
        self.user.refresh_from_db()
        self.assertEqual(self.user.first_name, 'Sara')

    def test_form_is_prefilled_and_has_upload_and_account_links(self):
        response = self.client.get(self.url)
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'enctype="multipart/form-data"')
        self.assertContains(response, 'value="Sara"')
        self.assertContains(response, reverse('account_email'))
        self.assertContains(response, reverse('account_change_password'))
        self.assertContains(response, 'name="csrfmiddlewaretoken"')

    def test_details_persist_only_for_current_user_and_reject_privileged_fields(self):
        data = self.details(user_id=self.other.pk, is_staff='on', is_superuser='on',
                            email='attacker@example.com', username='renamed')
        response = self.client.post(self.url, data, follow=True)
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Your profile has been saved.')
        self.user.refresh_from_db()
        self.other.refresh_from_db()
        self.assertEqual(self.user.first_name, 'Sarah')
        self.assertEqual(self.user.last_name, 'Ahmadi')
        self.assertEqual(self.user.phone, '+989121234567')
        self.assertEqual(self.user.address, '12 Example Street')
        self.assertEqual(self.user.city, 'Tehran')
        self.assertEqual(self.user.country, 'Iran')
        self.assertEqual(self.user.postal_code, '1234567890')
        self.assertEqual(self.user.email, 'sara@example.com')
        self.assertEqual(self.user.username, 'profile-owner')
        self.assertFalse(self.user.is_staff or self.user.is_superuser)
        self.assertEqual(self.other.first_name, '')
        self.assertContains(self.client.get(self.url), 'value="Sarah"')

    def test_upload_is_saved_as_resized_jpeg_and_survives_details_only_update(self):
        self.client.post(self.url, self.details(avatar=photo_upload()))
        self.user.refresh_from_db()
        saved = self.user.avatar.name
        self.assertTrue(saved.startswith(f'avatars/{self.user.pk}/'))
        self.assertTrue(saved.endswith('.jpg'))
        with self.user.avatar.open('rb') as source, Image.open(source) as image:
            self.assertEqual(image.format, 'JPEG')
            self.assertEqual(image.size, (800, 600))
        self.assertContains(self.client.get(self.url), self.user.avatar.url)
        self.assertContains(self.client.get(reverse('contactus')), self.user.avatar.url)
        self.client.post(self.url, self.details())
        self.user.refresh_from_db()
        self.assertEqual(self.user.avatar.name, saved)

    def test_replace_and_remove_photo_delete_old_files_after_save(self):
        self.client.post(self.url, self.details(avatar=photo_upload()))
        self.user.refresh_from_db()
        old = self.user.avatar.name
        storage = self.user.avatar.storage
        with self.captureOnCommitCallbacks(execute=True):
            self.client.post(self.url, self.details(avatar=photo_upload()))
        self.user.refresh_from_db()
        replacement = self.user.avatar.name
        self.assertNotEqual(old, replacement)
        self.assertFalse(storage.exists(old))
        self.assertTrue(storage.exists(replacement))
        with self.captureOnCommitCallbacks(execute=True):
            self.client.post(self.url, self.details(remove_avatar='on'))
        self.user.refresh_from_db()
        self.assertFalse(self.user.avatar)
        self.assertFalse(storage.exists(replacement))

    def test_invalid_phone_keeps_database_and_bound_form_values(self):
        response = self.client.post(self.url, {'phone': 'not-a-number', 'first_name': 'Unsaved'})
        self.assertEqual(response.status_code, 200)
        self.assertFormError(response.context['form'], 'phone',
                             'Enter a valid phone number (7–15 digits, optionally starting with +).')
        self.assertContains(response, 'value="Unsaved"')
        self.user.refresh_from_db()
        self.assertEqual(self.user.first_name, 'Sara')

    def test_corrupt_image_and_large_upload_are_rejected_without_saving(self):
        invalid_files = [
            SimpleUploadedFile('photo.png', b'not an image', content_type='image/png'),
            photo_upload(extra=b'x' * (5 * 1024 * 1024)),
        ]
        for upload in invalid_files:
            with self.subTest(name=upload.name, size=upload.size):
                response = self.client.post(self.url, self.details(avatar=upload))
                self.assertIn('avatar', response.context['form'].errors)
                self.user.refresh_from_db()
                self.assertFalse(self.user.avatar)
                self.assertEqual(self.user.first_name, 'Sara')

    def test_upload_and_remove_together_are_rejected(self):
        response = self.client.post(self.url, self.details(avatar=photo_upload(), remove_avatar='on'))
        self.assertIn('avatar', response.context['form'].errors)
        self.user.refresh_from_db()
        self.assertFalse(self.user.avatar)

    def test_unsupported_image_format_is_rejected(self):
        output = BytesIO()
        Image.new('RGB', (20, 20)).save(output, format='GIF')
        response = self.client.post(self.url, self.details(avatar=SimpleUploadedFile(
            'avatar.gif', output.getvalue(), content_type='image/gif',
        )))
        self.assertIn('avatar', response.context['form'].errors)
        self.user.refresh_from_db()
        self.assertFalse(self.user.avatar)

    def test_blank_optional_details_are_accepted(self):
        self.assertRedirects(self.client.post(self.url, {}), self.url)

    def test_persian_labels_numbers_and_success_message(self):
        self.client.cookies['django_language'] = 'fa'
        self.assertContains(self.client.get(self.url), 'نام خانوادگی')
        self.assertContains(self.client.get(self.url), 'ذخیرهٔ تغییرات')
        response = self.client.post(self.url, {'phone': '۰۹۱۲۱۲۳۴۵۶۷', 'postal_code': '۱۲۳۴۵۶۷۸۹۰'}, follow=True)
        self.assertContains(response, 'اطلاعات پروفایل ذخیره شد.')
        self.user.refresh_from_db()
        self.assertEqual(self.user.phone, '09121234567')
        self.assertEqual(self.user.postal_code, '1234567890')

    def test_post_requires_csrf(self):
        client = Client(enforce_csrf_checks=True)
        client.force_login(self.user)
        self.assertEqual(client.post(self.url, self.details()).status_code, 403)
