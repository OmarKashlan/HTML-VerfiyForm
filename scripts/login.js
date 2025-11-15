function validation() {
  // الحصول على "اي دي" حقل اسم المستخدم
  var user = document.getElementById("user").value;
  // الحصول على "اي دي" حقل كلمة المرور
  var pass = document.getElementById("pass").value;

  // التحقق من ملء حقل اسم المستخدم
  if (user == "") {
    // عرض رسالة الخطأ إذا كان حقل اسم المستخدم فارغًا
    document.getElementById("username").innerHTML =
      "يرجى ملء حقل اسم المستخدم";
    return false;
  }

  // التحقق من طول اسم المستخدم
  if (user.length <= 2 || user.length > 20) {
    // عرض رسالة الخطأ إذا كان طول اسم المستخدم غير صالح
    document.getElementById("username").innerHTML =
      "طول اسم المستخدم يجب أن يكون بين 2 و 20 حرفًا";
    return false;
  }

  // التحقق من ملء حقل كلمة المرور
  if (pass == "") {
    // عرض رسالة الخطأ إذا كان حقل كلمة المرور فارغًا
    document.getElementById("passwords").innerHTML =
      "يرجى ملء حقل كلمة المرور";
    return false;
  }

  // التحقق من طول كلمة المرور
  if (pass.length <= 5 || pass.length > 20) {
    // عرض رسالة الخطأ إذا كان طول كلمة المرور غير صالح
    document.getElementById("passwords").innerHTML =
      "طول كلمة المرور يجب أن يكون بين 5 و 20 حرفًا";
    return false;
  }

  // التحقق من تطابق كلمة المرور مع تأكيد كلمة المرور
  if (pass != confirmpass) {
    // عرض رسالة الخطأ إذا لم تتطابق كلمة المرور مع تأكيد كلمة المرور
    document.getElementById("confrmpass").innerHTML =
      "كلمة المرور غير مطابقة لتأكيد كلمة المرور";
    return false;
  }
}
