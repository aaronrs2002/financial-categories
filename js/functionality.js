
let findHeight = 100;
let theLabels = [];

const width = window.innerWidth;
let legendWidth = 500;

if (width < 768) {
    findHeight = 250;
    legendWidth = 435;
} else {
    findHeight = 100;

}

let currentChartData = {
    series: [],
    labels: theLabels,
    chart: {
        type: 'donut',
        total: 0,
        dataLabels: {
            enabled: true,
        },


        chart: {
            width: '100%',
        },
        legend: {
            show: true,
            showForSingleSeries: false,
            showForNullSeries: true,
            showForZeroSeries: true,
            position: 'bottom',
            horizontalAlign: 'left',
            floating: false,
            formatter: undefined,
            inverseOrder: false,
            width: legendWidth,
            height: findHeight,
            tooltipHoverFormatter: undefined,
            customLegendItems: [],
            offsetX: 15,
            offsetY: 0,
            labels: {
                colors: undefined,
                useSeriesColors: false
            },
            markers: {
                width: 12,
                height: 12,
                strokeWidth: 0,
                strokeColor: '#fff',
                fillColors: undefined,
                radius: 12,
                customHTML: undefined,
                onClick: undefined,
                offsetX: 0,
                offsetY: 0
            },
            itemMargin: {
                horizontal: 2,
                vertical: 0
            },
            onItemClick: {
                toggleDataSeries: true
            },
            onItemHover: {
                highlightDataSeries: true
            },
        },
        labels: theLabels,
        plotOptions: {
            bar: {
                dataLabels: {
                    position: 'bottom'
                }
            }
        },
        responsive: [{
            breakpoint: 480,
            options: {
                chart: {
                    width: 300,
                    horizontalAlign: 'left',
                    offsetX: 0,
                    offsetY: 0,

                },
                legend: {
                    width: 300,
                    position: 'bottom',
                    horizontalAlign: 'left',
                    offsetX: 0,
                    offsetY: 0,
                }
            }
        }],
        plotOptions: {
            pie: {
                customScale: 1,
                labels: true
            }
        }

    }
};


function noDuplicates() {
    let veryNoDuplicates = JSON.parse(
        localStorage.getItem("amountList") || "[]"
    );

    let verifyNames = [];
    amountList = [];

    for (let i = 0; i < veryNoDuplicates.length; i++) {
        if (verifyNames.indexOf(veryNoDuplicates[i].name.trim().toLowerCase()) === -1) {
            amountList.push(veryNoDuplicates[i]);
            verifyNames.push(veryNoDuplicates[i].name.trim().toLowerCase());
        } else {
            console.log("Duplicate removed: " + veryNoDuplicates[i].name);
        }
    }

    localStorage.setItem("amountList", JSON.stringify(amountList));
}



//end chart
let categories = [];
let amountList = [];

if (localStorage.getItem("amountList")) {
    noDuplicates();

}




function fillCategoryField() {

    let whichCategory = document.querySelector("select[name='availableCategories']").value;
    if (whichCategory === "default") {
        return false;
    }
    document.querySelector("input[name='amountCategory']").value = whichCategory;
}


function buildAvailableCategories(categories) {


    theLabels = [];
    currentChartData.series = [];
    let categoryObj = [];

    let availableCategoriesHTML = "<option value='default'>Select category</option>";
    for (let i = 0; i < categories.length; i++) {
        if (i === 0) {
            document.querySelector("select[name='availableCategories']").classList.remove("hide");
        }
        availableCategoriesHTML = availableCategoriesHTML + "<option value='" + categories[i] + "'>" + categories[i] + "</option>";
        categoryObj.push({
            categoryName: categories[i],
            categoryTotal: 0
        })
    }
    try {
        if (amountList.length) {
            for (let i = 0; i < amountList.length; i++) {
                for (let j = 0; j < categoryObj.length; j++) {
                    if (amountList[i].category === categoryObj[j].categoryName) {
                        categoryObj[j].categoryTotal = categoryObj[j].categoryTotal + Number(amountList[i].amount);
                    }
                }
            }
        }
    }
    catch (error) {
        globalAlert("alert-danger", "There is no data in this application: " + error);
        return false;
    }

    document.querySelector("select[name='availableCategories']").innerHTML = availableCategoriesHTML;

    for (let i = 0; i < categoryObj.length; i++) {
        currentChartData.series.push(categoryObj[i].categoryTotal)
        theLabels.push(categoryObj[i].categoryName)
    }
    currentChartData.labels = theLabels;

    setTimeout(() => {

        document.querySelector("#chart").innerHTML = "";
        var chart = new ApexCharts(document.querySelector("#chart"), currentChartData);
        chart.render();
    }, 1000);

}



function buildTotal() {

    if (localStorage.getItem("amountList")) {
        amountList = JSON.parse(localStorage.getItem("amountList"));



        localStorage.setItem("amountList", JSON.stringify(amountList));
    }
    else {
        amountList = [];
    }
    let amountTotal = 0;
    let amountCategoriesListTargetHTML = "";

    categories = [];

    for (let i = 0; i < amountList.length; i++) {
        amountTotal = amountTotal + Number(amountList[i].amount);

        if (categories.indexOf(amountList[i].category) === -1) {
            categories.push(amountList[i].category);

        }




    }

    buildAvailableCategories(categories);/*for select men--*/

    for (let j = 0; j < categories.length; j++) {
        amountCategoriesListTargetHTML = amountCategoriesListTargetHTML + `<li class="list-group-item list-group-item-action list-group-item-success">
                    <label>${categories[j]}: $<span data-${categories[j].replaceAll(" ", "-")}total="0">0</span> total</label><ul class="list-group" id="${categories[j].replaceAll(" ", "-")}amounts"></ul></li>`;

    }


    document.getElementById("amountCategoriesListTarget").innerHTML = amountCategoriesListTargetHTML;
    document.querySelector("#amountTotalTarget").innerHTML = "$" + amountTotal;

    //span data-category="${categories[j]}-total"


    for (let i = 0; i < amountList.length; i++) {
        let usedItems = [];
        for (let j = 0; j < categories.length; j++) {
            let amountListHTML = "";
            if (document.getElementById(categories[j].replaceAll(" ", "-") + "amounts")) {
                amountListHTML = document.getElementById(categories[j].replaceAll(" ", "-") + "amounts").innerHTML;
            }
            if (categories[j] === amountList[i].category) {

                if (usedItems.indexOf(amountList[i].name.replaceAll(" ", "-")) === -1) {
                    amountListHTML = amountListHTML + `<li class="list-group-item list-group-item-action list-group-item-info"><i class="fas fa-trash cursor-pointer"onClick="deleteListItem(${i})"></i>$${amountList[i].amount}:${amountList[i].name.replaceAll(" ", "-")}: <span data-${amountList[i].name.replaceAll(" ", "-")}percent></span></li>`;
                }

                usedItems.push(amountList[i].name.replaceAll(" ", "-"));
                if (document.getElementById(categories[j].replaceAll(" ", "-") + "amounts")) {
                    document.getElementById(amountList[i].category.replaceAll(" ", "-") + "amounts").innerHTML = amountListHTML;
                }

                currentCategoryTotal = document.querySelector(`span[data-${categories[j].replaceAll(" ", "-")}total]`).innerHTML;

                let itemPercent = 0;

                if (currentCategoryTotal !== 'undefined') {

                    currentCategoryTotal = Number(currentCategoryTotal) + Number(amountList[i].amount);
                    itemPercent = Number(currentCategoryTotal) + Number(amountList[i].amount);
                    document.querySelector(`span[data-${categories[j].replaceAll(" ", "-")}total]`).value = currentCategoryTotal;
                    document.querySelector(`span[data-${categories[j].replaceAll(" ", "-")}total]`).innerHTML = currentCategoryTotal;

                }


            }


        }

    }



    setTimeout(() => {
        for (let i = 0; i < amountList.length; i++) {
            let categoryTotal = document.querySelector("span[data-" + amountList[i].category.replaceAll(" ", "-") + "total]").innerHTML

            try {

                if (amountList[i].name.replaceAll(" ", " - ") !== 'undefined') {
                    document.querySelector("span[data-" + amountList[i].name.replaceAll(' ', '-') + "percent]").innerHTML = " " + ((Number(amountList[i].amount) / Number(categoryTotal)) * 100).toString().substring(0, ((Number(amountList[i].amount) / Number(categoryTotal)) * 100).toString().indexOf(".") + 4) + "%";
                }
            } catch (error) {
                console.log("name: " + error);
            }

        }

    }, 2000)









}

function addamount() {

    [].forEach.call(document.querySelectorAll(".error"), (e) => {
        e.classList.remove("error");
    });

    let validateFieldsList = ['amountName', "amountAmount", "amountCategory"];

    for (let i = 0; i < validateFieldsList.length; i++) {
        let ckField = document.querySelector("input[name='" + validateFieldsList[i] + "']").value;
        if (!document.querySelector("input[name='" + validateFieldsList[i] + "']").value) {
            document.querySelector("input[name='" + validateFieldsList[i] + "']").classList.add("error");
            return false;
        }
    }

    if (!amountList) {
        amountList = [];
    }



    let amountName = document.querySelector("input[name='amountName']").value;
    let amountAmount = document.querySelector("input[name='amountAmount']").value;
    let amountCategory = document.querySelector("input[name='amountCategory']").value;

    let veryNoDuplicates = JSON.parse(localStorage.getItem("amountList") || "[]");
    let checkForDup = [];
    for (let i = 0; i < veryNoDuplicates.length; i++) {
        checkForDup.push(veryNoDuplicates[i].name.trim().toLowerCase());

    }
    if (checkForDup.indexOf(amountName.trim().toLowerCase()) === -1) {
        amountList.push({ name: amountName, amount: amountAmount, category: amountCategory });
    } else {
        globalAlert("alert-danger", "You already have: " + amountName + " on your list. Be more specific. Maybe add a date to the duplicate name...");
        return false;
    }



    document.querySelector("input[name='amountName']").value = "";
    document.querySelector("input[name='amountAmount']").value = "";
    document.querySelector("input[name='amountCategory']").value = "";
    localStorage.setItem("amountList", JSON.stringify(amountList));

    buildTotal();

}



function deleteListItem(itemNumber) {
    tempamountList = []
    for (let i = 0; i < amountList.length; i++) {
        if (i !== itemNumber) {
            tempamountList.push(amountList[i]);
        }
    }

    amountList = tempamountList;
    localStorage.setItem("amountList", JSON.stringify(amountList));

    buildTotal();

}



function clearData() {

    categories = [];
    amountList = [];
    localStorage.removeItem("amountList");
    document.getElementById("chart").innerHTML = "";
    document.getElementById("amountCategoriesListTarget").innerHTML = "";
    document.querySelector("select[name='availableCategories']").innerHTML = "";
    document.querySelector("select[name='availableCategories']").classList.add("hide");
    document.getElementById("amountTotalTarget").innerHTML = "";
    globalAlert("alert-warning", "No Data");
    toggle("clearBt");
    buildAvailableCategories([])

    // return false;

}





buildTotal();







/*START DOWNLOAD JS*********************************************************/


function downloadData() {
    let tempData = [];
    if (localStorage.getItem("amountList")) {
        tempData = JSON.parse(localStorage.getItem("amountList"));
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(tempData, null, 2)], {
        type: 'application/json'
    }));
    a.setAttribute("download", "financial-categories.json");
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}


//START FILE READER
const fileReader = new FileReader();
let file;
function handleOnChange(event) {
    if (event.target.files[0]) {
        file = event.target.files[0];

        console.log("Selected file:", event.target.files[0]);
        console.log("File name:", event.target.files[0].name);
        console.log("File size:", event.target.files[0].size);
        console.log("File type:", event.target.files[0].type);




        document.querySelector("#fileUpload").classList.remove("hide");
        document.querySelector("#fileMerge").classList.remove("hide");
        globalAlert("alert-warning", `File selected. Select if you want to merge  with current data or not.`);
    } else {
        document.querySelector("#fileUpload").classList.add("hide");
        document.querySelector("#fileMerge").classList.add("hide");
    }
};
function handleOnSubmit(event, type, merge) {
    event.preventDefault();

    if (!file || type !== "json") {
        return false;
    }

    fileReader.onload = function (event) {
        try {
            let uploadedData = JSON.parse(event.target.result);

            console.log("Uploaded data:", uploadedData);

            if (!Array.isArray(uploadedData)) {
                throw new Error("Expected a JSON array.");
            }

            if (merge === "default") {
                amountList = uploadedData;
            } else {


                let existingData = JSON.parse(
                    localStorage.getItem("amountList") || "[]"
                );



                amountList = [...existingData, ...uploadedData];




            }



            localStorage.setItem(
                "amountList",
                JSON.stringify(amountList)
            );
            noDuplicates();
            buildTotal();

            document.querySelector("input[type='file']").value = "";
            document.querySelector("#fileUpload").classList.add("hide");
            document.querySelector("#fileMerge").classList.add("hide");

            globalAlert("alert-success", "Your file was uploaded.");

        } catch (error) {
            console.error(error);
            globalAlert("alert-danger", error.message);
        }
    };

    fileReader.onerror = function () {
        console.error(fileReader.error);
        globalAlert("alert-danger", "Unable to read file.");
    };

    fileReader.readAsText(file);
};


