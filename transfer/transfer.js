document.getElementById('transferForm').addEventListener('submit', function(event) {
  event.preventDefault();

  const form = event.target;
  const errors = [];

  // ตรวจสอบวันที่
  if (!form.date.value) errors.push("กรุณากรอกวันที่");

  // คณบดีคณะ
  if (!form.deanFaculty.value.trim()) errors.push("กรุณากรอกชื่อคณะใหม่");

  // คำนำหน้าชื่อ
  if (!form.title.value) errors.push("กรุณาเลือกคำนำหน้าชื่อ");

  // ชื่อ-นามสกุล
  if (!form.fullname.value.trim()) errors.push("กรุณากรอกชื่อ-นามสกุล");

  // รหัสนักศึกษา (9 หลักตัวเลข)
  if (!form.studentID.value.match(/^\d{9}$/)) errors.push("กรุณากรอกรหัสนักศึกษาให้ถูกต้อง (9 หลักตัวเลข)");

  // เบอร์มือถือ (ขึ้นต้น 08,09,06 และ 10 หลัก)
  if (!form.phone.value.match(/^(08|09|06)\d{8}$/)) errors.push("กรุณากรอกเบอร์โทรศัพท์มือถือให้ถูกต้อง เช่น 08xxxxxxxx");

  // หลักสูตร
  if (!form.program.value) errors.push("กรุณาเลือกหลักสูตร");

  // ภาคเรียน
  if (!form.semester.value) errors.push("กรุณาเลือกภาคเรียน");

  // สาขาวิชาเดิม
  if (!form.currentMajor.value.trim()) errors.push("กรุณากรอกสาขาวิชาเดิม");

  // คณะเดิม
  if (!form.currentFaculty.value.trim()) errors.push("กรุณากรอกคณะเดิม");

  // สาขาที่ต้องการโอนย้าย
  if (!form.transferMajor.value.trim()) errors.push("กรุณากรอกสาขาวิชาที่ต้องการโอนย้าย");

  // เหตุผล
  if (!form.reason.value.trim()) errors.push("กรุณากรอกเหตุผลในการขอโอนย้าย");

  if (errors.length > 0) {
    alert("กรุณาตรวจสอบข้อมูล:\n- " + errors.join("\n- "));
    return false;
  }

  alert("ส่งคำร้องสำเร็จ");
  form.submit();
});
