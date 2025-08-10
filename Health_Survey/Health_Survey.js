document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("healthForm");
    const diseaseCheckbox = document.getElementById("disease");
    const diseaseDetail = document.getElementById("diseaseDetail");

    const modal = document.getElementById("resultModal");
    const closeBtn = document.querySelector(".closeBtn");
    const bmiValue = document.getElementById("bmiValue");
    const bmiCategory = document.getElementById("bmiCategory");

    // แสดง/ซ่อน textarea โรคประจำตัว
    diseaseCheckbox.addEventListener("change", () => {
        diseaseDetail.style.display = diseaseCheckbox.checked ? "block" : "none";
    });

    // Submit Form
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        let isValid = true;

        // เคลียร์ error
        document.querySelectorAll(".error").forEach(el => el.textContent = "");

        const age = parseInt(document.getElementById("age").value);
        const gender = document.querySelector("input[name='gender']:checked");
        const weight = parseFloat(document.getElementById("weight").value);
        const height = parseFloat(document.getElementById("height").value);
        const diseaseDetailVal = diseaseDetail.value.trim();

        // Validation
        if (!age || age < 15 || age > 60) {
            document.getElementById("ageError").textContent = "กรุณากรอกอายุ 15-60 ปี";
            isValid = false;
        }
        if (!gender) {
            document.getElementById("genderError").textContent = "กรุณาเลือกเพศ";
            isValid = false;
        }
        if (!weight || weight <= 0) {
            document.getElementById("weightError").textContent = "กรุณากรอกน้ำหนักเป็นค่าบวก";
            isValid = false;
        }
        if (!height || height <= 0) {
            document.getElementById("heightError").textContent = "กรุณากรอกส่วนสูงเป็นค่าบวก";
            isValid = false;
        }
        if (diseaseCheckbox.checked && diseaseDetailVal === "") {
            document.getElementById("diseaseError").textContent = "กรุณาระบุโรคประจำตัว";
            isValid = false;
        }

        if (!isValid) return;

        // คำนวณ BMI
        const bmi = weight / Math.pow(height / 100, 2);
        let category = "";
        if (bmi < 18.5) category = "น้ำหนักน้อย";
        else if (bmi < 25) category = "ปกติ";
        else if (bmi < 30) category = "น้ำหนักเกิน";
        else category = "อ้วน";

        bmiValue.textContent = `ค่า BMI ของคุณคือ: ${bmi.toFixed(2)}`;
        bmiCategory.textContent = `หมวดหมู่: ${category}`;

        modal.style.display = "block";
    });

    // ปิด Modal
    closeBtn.onclick = () => modal.style.display = "none";
    window.onclick = (event) => {
        if (event.target === modal) modal.style.display = "none";
    };
});
