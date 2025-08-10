let form = document.querySelector('form');
let ticket_amount = document.getElementById('ticket-amount');
let message = document.getElementById('message');
let ticket_type = document.getElementById('tickettype');

form.addEventListener('submit', function(event) {

  event.preventDefault(); // หยุดการส่งฟอร์มปกติ

  // ตรวจสอบ validity ของฟอร์ม (required, pattern)
  if (!form.checkValidity()) {
    form.reportValidity(); // แสดงข้อความแจ้งเตือนของ browser
    return;
  }

  let selected_type = ticket_type.value;
  let amount = parseInt(ticket_amount.value);
  let selectedText = ticket_type.options[ticket_type.selectedIndex].text;

  // เช็คว่าผู้ใช้เลือกประเภทตั๋วหรือยัง (กรณีอยากเช็คเอง)
  if (!selected_type) {
    message.style.color = 'red';
    message.textContent = 'กรุณาเลือกประเภทของตั๋วก่อน';
    return;
  }

  // เช็คจำนวนตั๋วว่าเป็นตัวเลขและไม่ต่ำกว่า 1
  if (isNaN(amount) || amount < 1) {
    message.style.color = 'red';
    message.textContent = 'จำนวนตั๋วต้องไม่น้อยกว่า 1';
    return;
  }

  // เช็คเงื่อนไขตามประเภทตั๋ว
  if ((selected_type === 'vip' || selected_type === 'premium') && amount > 2) {
    message.style.color = 'red';
    message.textContent = 'VIP หรือ Premium จองได้ไม่เกิน 2 ใบ';
    return;
  }

  if (selected_type === 'normal' && amount > 5) {
    message.style.color = 'red';
    message.textContent = 'standard จองได้ไม่เกิน 5 ใบ';
    return;
  }

  // ผ่านทุกเงื่อนไข
  message.style.color = 'green';
  message.textContent = `จองตั๋วประเภท ${selectedText} จำนวน ${amount} ใบ สำเร็จ!`;

  // ถ้าต้องการส่งฟอร์มจริง ๆ ให้ใช้บรรทัดนี้
  // form.submit();
});
