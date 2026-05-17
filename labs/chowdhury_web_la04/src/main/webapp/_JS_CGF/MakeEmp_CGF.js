function MakeEmp_CGF() {

    var empCGF = document.createElement("div");
    empCGF.classList.add("emp")

    var emp1 = MakeEmp({
        name: "Markiplier",
        title: "Senior Developer",
        salary: 95000,
        img_url: "userPics/justin.jpg"
    });

    var emp2 = MakeEmp({});

    empCGF.appendChild(emp1);
    empCGF.appendChild(emp2);

    return empCGF;
}
