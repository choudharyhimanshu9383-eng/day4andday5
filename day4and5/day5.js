//Day 5 — DOM Manipulation & Events
//26.->day5.html,sc.js
//27.->output
//&lt;b&gt;bold&lt;/b&gt;
//29.output->[object Object]
//30.->output 0
//32.
const p = document.createElement('p');

document.body.appendChild(p);

p.addEventListener(
    'click',
    () => console.log('fired')
);

p.dispatchEvent(
    new Event('click')
);

p.remove();

p.dispatchEvent(
    new Event('click')
);
//output->fired
//fired
//33.s.html,s.js
//34.
//// Parent pe listener, child pe click hua
// e.target = ?
// e.currentTarget = ?
// Concrete example ke saath explain karo.
//e.html,e.js
//35.
//output->val
//36.
//him.html and him.js
//37.
//gp.html and go.js
//38.virtualDOM(config) function banao
//Input: { tag: 'div', props: { id: 'x', class: 'box' },
//children: [{ tag: 'span', text: 'hi' }] }
//Output: Real DOM node — recursively build karo.
function virtualDOM(config) {

    const element =
        document.createElement(
            config.tag
        );

    // props
    if (config.props) {

        for (const key in config.props) {

            element.setAttribute(
                key,
                config.props[key]
            );
        }
    }

    // text
    if (config.text) {

        element.textContent =
            config.text;
    }

    // children
    if (config.children) {

        config.children.forEach(child => {

            element.appendChild(
                virtualDOM(child)
            );

        });
    }

    return element;
}
//39.
//Form validation karo — vanilla JS
//Submit default rokko. Name + email validate karo JS mein.
//Error messages DOM mein proper jagah dikhao.
// ans->39.html and 39.js
//40.
/// Drag & Drop reorder banao
//dragstart, dragover, drop events use karo.
//Final order localStorage mein save 
//40.html and 40.js
//41.
//localStorage wrapper class banao
//get(key), set(key, val), remove(key), clear() — sab JSON serialize kare.
//Bonus: set(key, val, ttlSeconds) — expiry support bhi do
class Storage {

    set(
        key,
        value,
        ttlSeconds = null
    ) {

        const data = {

            value,

            expiry:
                ttlSeconds
                ? Date.now() +
                  ttlSeconds * 1000
                : null
        };

        localStorage.setItem(
            key,
            JSON.stringify(data)
        );
    }

    get(key) {

        const item =
        localStorage.getItem(key);

        if (!item) {
            return null;
        }

        const data =
        JSON.parse(item);

        if (
            data.expiry &&
            Date.now() > data.expiry
        ) {

            localStorage.removeItem(
                key
            );

            return null;
        }

        return data.value;
    }

    remove(key) {

        localStorage.removeItem(
            key
        );
    }

    clear() {

        localStorage.clear();
    }
}
//41.
//Do counters banao
//1) sessionStorage counter — reload par reset
//2) localStorage counter — reload par persist
//Dono UI mein clearly alag dikhao.
//CODE KARO D
//41.html and 41.js
//44.Image gallery banao — zero CSS frameworks
//Thumbnails click par large preview dikhao.
//Next / Prev navigation buttons bhi.
//Keyboard arrows bhi support karo.
//44.html and 44.js
//46.
//getSiblings(el) — saare siblings
//getAncestors(el) — parent chain
//getAllDescendants(el) — sab children recursively
//doudt
//48.day5.js
const output =
document.getElementById("output");

const shortcuts = {

    "Ctrl+s": () => {
        output.textContent =
        "Saved!";
    },

    "Ctrl+z": () => {
        output.textContent =
        "Undo!";
    },

    "Escape": () => {
        output.textContent =
        "Cancelled!";
    }
};

document.addEventListener(
    "keydown",
    (e) => {

        let key;

        if (e.ctrlKey) {

            key =
            "Ctrl+" +
            e.key.toLowerCase();

        } else {

            key = e.key;
        }

        if (shortcuts[key]) {

            e.preventDefault();

            shortcuts[key]();
        }
    }
);
//49.
//day5.js
const images =
document.querySelectorAll(".lazy");

const observer =
new IntersectionObserver(
(entries, obs) => {

    entries.forEach(entry => {

        if (
            entry.isIntersecting
        ) {

            const img =
            entry.target;

            img.src =
            img.dataset.src;

            img.onload =
            () => {

                img.classList.add(
                    "loaded"
                );
            };

            obs.unobserve(img);
        }
    });
}
);

images.forEach(img => {
    observer.observe(img);
});
//50.
//day5.js
const data = [

    {
        name:"Himanshu",
        age:20,
        city:"Delhi"
    },

    {
        name:"Rahul",
        age:22,
        city:"Mumbai"
    },

    {
        name:"Aman",
        age:19,
        city:"Pune"
    }
];

const table =
document.createElement("table");

table.border = "1";

const headerRow =
document.createElement("tr");

["Name","Age","City"]
.forEach(text => {

    const th =
    document.createElement("th");

    th.textContent = text;

    headerRow.appendChild(th);
});

table.appendChild(headerRow);

data.forEach(person => {

    const row =
    document.createElement("tr");

    Object.values(person)
    .forEach(value => {

        const td =
        document.createElement("td");

        td.textContent =
        value;

        row.appendChild(td);
    });

    table.appendChild(row);
});

document
.getElementById(
    "tableContainer"
)
.appendChild(table);
//51.
//output->hi alert(1)
//57.
parent.addEventListener(
    "click",
    () => console.log("parent capture"),
    true
);

parent.addEventListener(
    "click",
    () => console.log("parent bubble"),
    false
);

child.addEventListener(
    "click",
    () => console.log("child")
);
//58.
// will given below
const box =
document.getElementById("box");

const output =
document.getElementById("output");

const deepCloneBtn =
document.getElementById("deepCloneBtn");

const shallowCloneBtn =
document.getElementById("shallowCloneBtn");

// Event Listener on Original Button
document
.getElementById("originalBtn")
.addEventListener("click", () => {

    alert("Original Button Clicked!");

});

// Deep Clone
deepCloneBtn.addEventListener(
    "click",
    () => {

        const clone =
        box.cloneNode(true);

        clone.id =
        "deepClone";

        output.appendChild(clone);

        console.log(
            "Deep Clone Added"
        );
    }
);

// Shallow Clone
shallowCloneBtn.addEventListener(
    "click",
    () => {

        const clone =
        box.cloneNode(false);

        clone.id =
        "shallowClone";

        output.appendChild(clone);

        console.log(
            "Shallow Clone Added"
        );
    }
);
//question 59,67,68,69 => doudt
//66.
// js is given below
const headers =
document.querySelectorAll(
    ".accordion-header"
);

headers.forEach(header => {

    header.addEventListener(
        "click",
        () => {

            const currentContent =
            header.nextElementSibling;

            document
            .querySelectorAll(
                ".accordion-content"
            )
            .forEach(content => {

                if(
                    content !== currentContent
                ){

                    content.classList.remove(
                        "active"
                    );
                }
            });

            currentContent.classList.toggle(
                "active"
            );
        }
    );

});
//65.
el.style.color = "red";

el.setAttribute(
    "style",
    "color:red"
);

el.classList.add(
    "text-red"
);
//77.
// js was given below
const container =
document.getElementById(
    "toast-container"
);

const toast = {

    show(
        message,
        type = "success",
        durationMs = 3000
    ){

        const div =
        document.createElement("div");

        div.className =
        `toast ${type}`;

        div.innerHTML = `
            <span>${message}</span>
            <span class="close">
                ×
            </span>
        `;

        container.appendChild(div);

        // Manual Close
        div.querySelector(".close")
        .addEventListener(
            "click",
            () => {
                div.remove();
            }
        );

        // Auto Close
        setTimeout(() => {

            div.remove();

        }, durationMs);
    }
};
//78.
//html code 77.html ma hai
// js code give below
let todos =
JSON.parse(
    localStorage.getItem("todos")
) || [];

let filter = "all";

const input =
document.getElementById(
    "taskInput"
);

const list =
document.getElementById(
    "taskList"
);

document
.getElementById("addBtn")
.addEventListener(
    "click",
    addTodo
);

function save(){

    localStorage.setItem(
        "todos",
        JSON.stringify(todos)
    );
}

function addTodo(){

    const text =
    input.value.trim();

    if(!text) return;

    todos.push({
        text,
        done:false
    });

    input.value = "";

    save();
    render();
}

function render(){

    list.innerHTML = "";

    let filtered =
    todos.filter(todo => {

        if(filter === "active")
            return !todo.done;

        if(filter === "done")
            return todo.done;

        return true;
    });

    filtered.forEach(
        (todo,index) => {

        const li =
        document.createElement("li");

        if(todo.done){
            li.classList.add(
                "done"
            );
        }

        const span =
        document.createElement(
            "span"
        );

        span.textContent =
        todo.text;

        li.appendChild(span);

        // Done
        const doneBtn =
        document.createElement(
            "button"
        );

        doneBtn.textContent =
        "Done";

        doneBtn.onclick = () => {

            todo.done =
            !todo.done;

            save();
            render();
        };

        // Edit
        const editBtn =
        document.createElement(
            "button"
        );

        editBtn.textContent =
        "Edit";

        editBtn.onclick = () => {

            const newText =
            prompt(
                "Edit Task",
                todo.text
            );

            if(newText){

                todo.text =
                newText;

                save();
                render();
            }
        };

        // Delete
        const deleteBtn =
        document.createElement(
            "button"
        );

        deleteBtn.textContent =
        "Delete";

        deleteBtn.onclick = () => {

            const realIndex =
            todos.indexOf(todo);

            todos.splice(
                realIndex,
                1
            );

            save();
            render();
        };

        li.appendChild(doneBtn);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        list.appendChild(li);
    });
}

function setFilter(type){

    filter = type;

    render();
}

render();
//q.70,74,79,81=> doudt
//q.84,86,90=> doudt
//82.
//js given below
const data = [
    "Himanshu",
    "Rahul",
    "Sahil",
    "Sania",
    "Sejal",
    "Ramesh",
    "Mohit",
    "Gyan"
];

const searchBox = document.getElementById("searchBox");
const list = document.getElementById("list");

function showItems(items, searchText = "") {
    list.innerHTML = "";

    items.forEach(item => {
        let text = item;

        if (searchText) {
            const regex = new RegExp(searchText, "gi");

            text = item.replace(
                regex,
                match => `<span class="highlight">${match}</span>`
            );
        }

        const li = document.createElement("li");
        li.innerHTML = text;
        list.appendChild(li);
    });
}

// Initial list
showItems(data);

// Debounce Function
function debounce(func, delay) {
    let timer;

    return function () {
        clearTimeout(timer);

        timer = setTimeout(() => {
            func();
        }, delay);
    };
}

const searchData = () => {
    const value = searchBox.value.toLowerCase();

    const filtered = data.filter(item =>
        item.toLowerCase().includes(value)
    );

    showItems(filtered, value);
};

searchBox.addEventListener(
    "input",
    debounce(searchData, 300)
);
