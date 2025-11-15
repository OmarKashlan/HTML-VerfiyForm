function validation() {
  // الحصول على قيمة حقل الاسم
  var name = document.getElementById("name").value;
  // الحصول على قيمة حقل اسم المستخدم
  var user = document.getElementById("user").value;
  // الحصول على قيمة حقل كلمة المرور
  var pass = document.getElementById("pass").value;
  // الحصول على قيمة حقل تأكيد كلمة المرور
  var confirmpass = document.getElementById("conpass").value;
  // الحصول على قيمة حقل رقم الهاتف
  var mobileNumber = document.getElementById("mobileNumber").value;
  // الحصول على قيمة حقل البريد الإلكتروني
  var emails = document.getElementById("emails").value;

  // التحقق من ملء حقل الاسم
  if (name == "") {
      // عرض رسالة الخطأ إذا كان حقل الاسم فارغًا
      document.getElementById("Name").innerHTML =
          "يرجى ملء حقل الاسم";
      return false;
  }

  // التحقق من ملء حقل البريد الإلكتروني
  if (emails == "") {
      // عرض رسالة الخطأ إذا كان حقل البريد الإلكتروني فارغًا
      document.getElementById("emailids").innerHTML =
          " يرجى ملء حقل البريد الإلكتروني";
      return false;
  }

  // التحقق من ملء حقل اسم المستخدم
  if (user == "") {
      // عرض رسالة الخطأ إذا كان حقل اسم المستخدم فارغًا
      document.getElementById("username").innerHTML =
          "يرجى ملء حقل اسم المستخدم";
      return false;
  }

  // التحقق من طول اسم المستخدم
  if (user.length <= 3 || user.length > 20) {
      // عرض رسالة الخطأ إذا كان طول اسم المستخدم غير صالح
      document.getElementById("username").innerHTML =
          " طول اسم المستخدم يجب أن يكون بين 3 و 20 حرفًا";
      return false;
  }


  // التحقق من ملء حقل كلمة المرور
  if (pass == "") {
      // عرض رسالة الخطأ إذا كان حقل كلمة المرور فارغًا
      document.getElementById("passwords").innerHTML =
          " يرجى ملء حقل كلمة المرور";
      return false;
  }

  // التحقق من طول كلمة المرور
  if (pass.length <= 5 || pass.length > 20) {
      // عرض رسالة الخطأ إذا كان طول كلمة المرور غير صالح
      document.getElementById("passwords").innerHTML =
          " طول كلمة المرور يجب أن يكون بين 5 و 20 حرفًا";
      return false;
  }

  // التحقق من تطابق كلمة المرور مع تأكيد كلمة المرور
  if (pass != confirmpass) {
      // عرض رسالة الخطأ إذا لم تتطابق كلمة المرور مع تأكيد كلمة المرور
      document.getElementById("confrmpass").innerHTML =
          " كلمة المرور غير متطابقة";
      return false;
  }

  // التحقق من ملء حقل تأكيد كلمة المرور
  if (confirmpass == "") {
      // عرض رسالة الخطأ إذا كان حقل تأكيد كلمة المرور فارغًا
      document.getElementById("confrmpass").innerHTML =
          "يرجى ملء حقل تأكيد كلمة المرور";
      return false;
  }

  // التحقق من ملء حقل رقم الهاتف
  if (mobileNumber == "") {
      // عرض رسالة الخطأ إذا كان حقل رقم الهاتف فارغًا
      document.getElementById("mobileno").innerHTML =
          "يرجى ملء حقل رقم الهاتف";
      return false;
  }


  // التحقق من أن طول رقم الهاتف يساوي 11 رقمًا
  if (mobileNumber.length != 11) {
      // عرض رسالة الخطأ إذا كان طول رقم الهاتف غير صالح
      document.getElementById("mobileno").innerHTML =
          "يجب أن يتكون رقم الهاتف من 11 رقمًا فقط";
      return false;
  }
}
