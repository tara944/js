

const registrationForm =
document.getElementById("registrationForm");




const nameEl =
document.getElementById("name");

const emailEl =
document.getElementById("mail");

const passwordEl =
document.getElementById("password");

const ageEl =
document.getElementById("age");

const dobEl =
document.getElementById("dob");

const qualificationEl =
document.getElementById("qualification");

const resumeEl =
document.getElementById("resume");

const introductionEl =
document.getElementById("introduction");



dobEl.addEventListener("change", () => {

    let dob = new Date(dobEl.value);
    let today = new Date();

    let age =
        today.getFullYear() -
        dob.getFullYear();

    
    let monthDiff = today.getMonth() - dob.getMonth();

    if (
        monthDiff < 0 ||
        (monthDiff === 0 && today.getDate() < dob.getDate())
    ) {
        age--;
    }

   
    if (age < 18) {
        alert("Age must be 18 or above");
        ageEl.value = "";
        dobEl.value = "";
        return;
    }

    ageEl.value = age;

});


nameEl.addEventListener("input", () => {

    removeError(nameEl);

    let value =
    nameEl.value.trim();

    if(value.length < 3){

        showError(
            nameEl,
            "Name must be minimum 3 characters"
        );
    }

});


emailEl.addEventListener("input", () => {

    removeError(emailEl);

    let value =
    emailEl.value.trim();

    if(!validateEmail(value)){

        showError(
            emailEl,
            "Invalid Email"
        );
    }

});



passwordEl.addEventListener("input", () => {

    removeError(passwordEl);

    let value =
    passwordEl.value.trim();

    if(value.length < 8){

        showError(
            passwordEl,
            "Password minimum 8 characters"
        );
    }

});



introductionEl.addEventListener("input", () => {

    removeError(introductionEl);

    let value =
    introductionEl.value.trim();

    if(value.length < 10){

        showError(
            introductionEl,
            "Introduction too short"
        );
    }

});



const handleSubmit = (e) => {

    e.preventDefault();

    try{

        let cleanName =
        nameEl.value.trim();

        let cleanEmail =
        emailEl.value.trim();

        let cleanPassword =
        passwordEl.value.trim();

        let cleanAge =
        ageEl.value.trim();

        let cleanDob =
        dobEl.value.trim();

        let cleanQualification =
        qualificationEl.value.trim();

        let cleanIntroduction =
        introductionEl.value.trim();

        let cleanResume =
        resumeEl.files[0];

        let genderEl =
        document.querySelector(
            'input[name="gender"]:checked'
        );

        let cleanGender =
        genderEl?.value;

        let skillsEls =
        document.querySelectorAll(
            'input[name="skills"]:checked'
        );

        let cleanSkills = [];

        skillsEls.forEach((skill)=>{

            cleanSkills.push(skill.value);

        });

        let formData = {

            name: cleanName,
            email: cleanEmail,
            password: cleanPassword,
            age: cleanAge,
            dob: cleanDob,
            gender: cleanGender,
            skills: cleanSkills,
            qualification: cleanQualification,
            resume: cleanResume?.name,
            introduction: cleanIntroduction

        };

        console.log(formData);

        alert("Form Submitted Successfully");

        registrationForm.reset();

    }catch(error){

        console.error(error);

    }

};

registrationForm.addEventListener(
    "submit",
    handleSubmit
);


function validateEmail(email){

    let emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);

}

function createErrorEl(message){

    const errEl =
    document.createElement("span");

    errEl.classList.add("error");

    errEl.textContent = message;

    return errEl;

}

function showError(inputEl, message){

    removeError(inputEl);

    let errEl =
    createErrorEl(message);

    inputEl.parentElement.appendChild(errEl);

}

function removeError(inputEl){

    inputEl
    .parentElement
    .querySelector(".error")
    ?.remove();

}