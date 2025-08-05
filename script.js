/* 
133, 107, 107
113, 133, 107
112, 107, 133
133, 107, 107
120, 133, 107
189, 242, 135
135, 156, 242
242, 135, 203
143, 54, 111
93, 71, 146
            */

window.onload = function () {
    loadItemsFromLocalStorage();
    attachDeleteButtonListeners();
};


function addItemToList() {
    // let test = "rgb(133, 107, 107)"
    var l = undefined

    let c = Math.floor(Math.random() * 9)
    if (c == 0) {
        l = "rgb(0, 169, 255)"
    }
    else if (c == 1) {
        l = "rgb(168, 223, 142)"
    }
    else if (c == 2) {
        l = "rgb(255, 234, 32)"
    }
    else if (c == 3) {
        l = "rgb(133, 107, 107)"
    }
    else if (c == 4) {
        l = "rgb(120, 133, 107)"
    }
    else if (c == 5) {
        l = "rgb(189, 242, 135)"
    }
    else if (c == 6) {
        l = "rgb(135, 156, 242)"
    }
    else if (c == 7) {
        l = "rgb(242, 135, 203)"
    }
    else if (c == 8) {
        l = "rgb(143, 54, 111)"
    }
    else if (c == 9) {
        l = "rgb(93, 71, 146)"
    }
    console.log(c)

    let inputValue = document.getElementById('sch').value;
    if (inputValue.trim() !== '') {
        var itemList = document.getElementById('itemList');
        var listItem = document.createElement('li');
        
        
        

        // Add task content
        var taskContent = document.createElement('p');
        
        taskContent.appendChild(document.createTextNode(inputValue));

        // Add timestamp
        var timestamp = document.createElement('p');
        timestamp.className = 'timestamp';
        timestamp.appendChild(document.createTextNode(getFormattedDateTime()));

        listItem.appendChild(taskContent);
        listItem.appendChild(timestamp);

        var deleteButton = document.createElement('button');
        deleteButton.appendChild(document.createTextNode('Delete'));
        deleteButton.onclick = function () {
            deleteItem(this);
        };
        listItem.appendChild(deleteButton);

        // Change the text color here
        taskContent.style.color = l; // Change 'blue' to the desired color

        itemList.appendChild(listItem);
        saveItemsToLocalStorage();
        attachDeleteButtonListeners();
        document.getElementById('sch').value = '';
        var check = inputValue.indexOf("/1")
        console.log(`The word contains ${check}`)
        // if (check > 0) {
        //     taskContent.style.color = 'rgb(0, 169, 255)';
        //     console.log(inputValue)
        //     String(inputValue)
        //     console.log(inputValue)
        //     inputValue = inputValue.slice(-1)
        //     taskContent.appendChild(document.createTextNode(inputValue));
        }
        

    }



// }



function deleteItem(button) {
    var listItem = button.parentNode;
    var itemList = listItem.parentNode;
    itemList.removeChild(listItem);
    saveItemsToLocalStorage();
}

function clearAll() {
    var itemList = document.getElementById('itemList');
    itemList.innerHTML = '';
    saveItemsToLocalStorage();
}

function getFormattedDateTime() {
    var now = new Date();
    var options = { year: 'numeric', month: 'short', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric', hour12: false };
    return now.toLocaleString('en-US', options);
}

function saveItemsToLocalStorage() {
    var itemList = document.getElementById('itemList').innerHTML;
    localStorage.setItem('items', itemList);
}

function loadItemsFromLocalStorage() {
    var itemList = localStorage.getItem('items');
    if (itemList) {
        document.getElementById('itemList').innerHTML = itemList;
    }
}

function attachDeleteButtonListeners() {
    var deleteButtons = document.querySelectorAll('ul#itemList button');
    deleteButtons.forEach(function (button) {
        button.onclick = function () {
            deleteItem(this);
        };
    });
}
