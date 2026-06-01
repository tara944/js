const userProfile = {
  id: 101,
  name: "Tara Singh",
  email: "tara@gmail.com",
  skills: ["HTML", "CSS", "JavaScript"],
  isActive: true,

 
  getUserInfo() {
    return `
    ID: ${this.id}
    Name: ${this.name}
    Email: ${this.email}
    Skills: ${this.skills.join(", ")}
    Active: ${this.isActive}
        `;
    },

  
  addSkill(skill) {
    this.skills.push(skill);
  },

 
  deactivate() {
    this.isActive = false;
  }
};



console.log(userProfile.getUserInfo());

userProfile.addSkill("React");
console.log(userProfile.skills);

userProfile.deactivate();
console.log(userProfile.isActive);