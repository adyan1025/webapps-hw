function MakeEmp({
    name = "unknown",
    title = "unknown",
    salary = 0,
    img_url = ""
} ={}) {
    var empObj = document.createElement("div");
    empObj.classList.add("empCard")

    var img = document.createElement("img");
    img.src = img_url;
    img.alt = name;
    img.oneerror = function() {
        console.log("Image failed to load.");
        this.style.display='none';
    }
    empObj.appendChild(img);

    var nameDiv = document.createElement("h1");
    nameDiv.innerHTML = name;
    empObj.appendChild(nameDiv);

    var titleDiv = document.createElement("div");
    titleDiv.innerHTML = "Role: " + title;
    empObj.appendChild(titleDiv);

    var salaryDiv = document.createElement("div");
    salaryDiv.innerHTML = "$" + salary;
    empObj.appendChild(salaryDiv);

    var rowForm1 = document.createElement("div");
    rowForm1.classList.add("rowForm");

    var titleInput = document.createElement("input");
    titleInput.type = "text";

    var titleBtn = document.createElement("button");
    titleBtn.innerHTML = "Change Title";

    titleBtn.onclick = function () {
        if (titleInput.value !== "") {
            title = titleInput.value;
            titleDiv.innerHTML = "Role: " + title;
            titleInput.value = "";
        }
    };

    rowForm1.appendChild(titleInput);
    rowForm1.appendChild(titleBtn);
    empObj.appendChild(rowForm1);

    var rowForm2 = document.createElement("div");
    rowForm2.classList.add("rowForm");

    var salaryInput = document.createElement("input");
    salaryInput.type = "text";

    var salaryBtn = document.createElement("button");
    salaryBtn.innerHTML = "Add to Salary";

    salaryBtn.onclick = function () {
        var val = Number(salaryInput.value);

        if (isNaN(val)) {
            alert("Please enter a number");
            return;
        }

        salary += val;
        salaryDiv.innerHTML = "$" + salary;
        salaryInput.value = "";
    };

    rowForm2.appendChild(salaryInput);
    rowForm2.appendChild(salaryBtn);
    empObj.appendChild(rowForm2);

    return empObj;
}
