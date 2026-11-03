
import polib

translations = {
    "Quantity": "تعداد",
    "Total": "جمع کل",
    "Your cart is empty.": "سبد خرید شما خالی است.",
    "Go to product list": "رفتن به فهرست محصولات",
    "Total amount": "مبلغ کل",
    "Checkout": "نهایی کردن خرید",
    "Go to cart": "رفتن به سبد خرید",
    "City": "شهر",
    "Postal Code": "کد پستی",
    "Place Order": "ثبت سفارش",
    "Order Summary": "خلاصه سفارش",
    "Product": "محصول",
    "Payment Method": "روش پرداخت",
    "Zarinpal Online Gateway": "درگاه آنلاین زرین‌پال",
    "Contact information": "اطلاعات تماس",
    "Postal address": "نشانی پستی",
    "Iran": "ایران",
    "Contact number": "شماره تماس",
    "Subtotal": "جمع جزء",
    "Shipping": "هزینه ارسال",
    "Total Paid": "مبلغ پرداخت‌شده",
    "Products detail": "جزئیات محصول",
    "Add to cart": "افزودن به سبد خرید",
    "Description": "توضیحات",
    "Attributes": "ویژگی‌ها",
    "Reviews": "نظرات",
    "Weight": "وزن",
    "Size": "اندازه",
    "No reviews yet": "هنوز نظری ثبت نشده است.",
    "Discount": "تخفیف",
    "Home": "خانه",
    "Weblog": "وبلاگ",
    "Signup": "ثبت‌نام",
    "login": "ورود",
    "Contact us": "تماس با ما",
    "Contact Us": "تماس با ما",
    "Logout": "خروج",
    "Log out": "خروج",
    "Login": "ورود",
    "About Us": "درباره ما",
    "Regulations": "قوانین و مقررات",
    "All rights reserved": "تمامی حقوق محفوظ است",
    "Search products": "جست‌وجوی محصولات",
    "Welcome back": "خوش برگشتید",
    "Username": "نام کاربری",
    "Password": "گذرواژه",
    "Sign In": "ورود",
    "Forgot your password?": "گذرواژه‌تان را فراموش کرده‌اید؟",
    "Track your orders": "پیگیری سفارش‌ها",
    "Save your favorites": "ذخیره علاقه‌مندی‌ها",
    "Faster checkout": "خرید سریع‌تر",
    "Exclusive offers": "پیشنهادهای ویژه",
    "Don't have an account yet?": "هنوز حساب کاربری ندارید؟",
    "Create an account": "ایجاد حساب کاربری",
    "Cancel": "لغو",
    "Reset password": "بازنشانی گذرواژه",
    "Reset Password": "بازنشانی گذرواژه",
    "Email address": "نشانی ایمیل",
    "Send reset link": "ارسال پیوند بازنشانی",
    "Back to Login": "بازگشت به صفحه ورود",
    "Check your email": "ایمیل خود را بررسی کنید",
    "Change Password": "تغییر گذرواژه",
    "Password Changed": "گذرواژه تغییر کرد",
    "Sign up and Login": "ثبت‌نام و ورود",
    "Sign up": "ثبت‌نام",
    "Your email": "ایمیل شما",
    "Confirm Password": "تأیید گذرواژه",
    "Already have an account?": "از قبل حساب کاربری دارید؟",
    "Sign in": "ورود",
}

po = polib.pofile("locale/fa/LC_MESSAGES/django.po")
count = 0

for entry in po:
    key = entry.msgid.strip()

    if key in translations and not entry.msgstr.strip():
        entry.msgstr = translations[key]
        count += 1

po.save()

print(f"{count} translations added.")
