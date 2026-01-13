"use strict"

const bookmarkName = document.getElementById("name");
const bookmarkwebsite = document.getElementById("website");
const button = document.getElementById("btn");
const form = document.querySelector("#form");
const bookmarkList = document.querySelector(".bookmark-list");

form.addEventListener("submit", addBookmark);

let allBookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

function addBookmark(e){
    e.preventDefault();
    let nameValue = bookmarkName.value;
    let websiteValue = bookmarkwebsite.value;

    if (nameValue === "" || websiteValue === ""){
        alert("You need to enter valid inputs");
        return;
    }

    allBookmarks.push({
        id:Date.now(),
        nameValue,
        websiteValue
    });

    localStorage.setItem("bookmarks", JSON.stringify(allBookmarks));
    updateBookmarkList();
    form.reset();
}

function updateBookmarkList(){
    bookmarkList.textContent = "";

    allBookmarks.forEach((bookmark) =>{
        let li = document.createElement("li");
        li.classList.add("bookmark");
        li.innerHTML = `
        <span><a href="${bookmark.websiteValue}" target = "_blank">
        ${bookmark.nameValue}</a></span>
        <span onclick=removeBookmark(${bookmark.id}) class="remove">Remove</span>`;
        bookmarkList.appendChild(li);
    });
}

function removeBookmark(id){
    allBookmarks = allBookmarks.filter(bookmark => bookmark.id != id);
    localStorage.setItem("bookmarks", JSON.stringify(allBookmarks))
    updateBookmarkList()
}

updateBookmarkList()
