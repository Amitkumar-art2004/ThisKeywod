let form = document.querySelector("form");
let userName = document.querySelector("#name");
let role = document.querySelector("#role");
let bio = document.querySelector("#bio");
let photo = document.querySelector("#photo");
const card = document.createElement("div");


const userManager = {
    users : [],
    init : function(){
        form.addEventListener("submit", this.submitFrom.bind(this))
    },
    submitFrom : function(e){
        e.preventDefault();
        this.addUser();
    },
    addUser : function(){
        this.users.push({
            userName : userName.value,
            role : role.value,
            bio : bio.value,
            photo : photo.value
        });
        form.reset();
        this.renderUser();
    },
    renderUser: function () {
        document.querySelector(".userss").innerHTML = "";

        this.users.forEach((user, index) => {

            const card = document.createElement("div");
            card.className =
                "relative bg-white rounded-3xl shadow-lg p-8 text-center hover:-translate-y-2 hover:shadow-2xl transition duration-300";

            // Close Button
            const closeBtn = document.createElement("button");
            closeBtn.className =
                "absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-red-100 text-red-600 hover:bg-red-200 font-bold";
            closeBtn.textContent = "×";

            closeBtn.addEventListener("click", () => {
                this.users.splice(index, 1);
                this.renderUser();
            });

            // Image
            const img = document.createElement("img");
            img.src = user.photo;
            img.alt = "User";
            img.className =
                "w-28 h-28 rounded-full object-cover mx-auto border-4 border-blue-100";

            // Name
            const name = document.createElement("h2");
            name.className = "text-2xl font-bold text-slate-800 mt-5";
            name.textContent = user.userName;

            // Role
            const role = document.createElement("p");
            role.className = "text-blue-600 font-medium mt-1";
            role.textContent = user.role;

            // Bio
            const bio = document.createElement("p");
            bio.className = "text-slate-500 mt-4";
            bio.textContent = user.bio;

            card.appendChild(closeBtn);
            card.appendChild(img);
            card.appendChild(name);
            card.appendChild(role);
            card.appendChild(bio);

            document.querySelector(".userss").appendChild(card);
        });
    },
    // removeUser : function(){
    //     this.users.forEach(function(user){
    //         card.addEventListener("click", function(){
    //             this.user.pop()
    //         })
    //     })
    //     this.renderUser()
    // }


}
userManager.init();