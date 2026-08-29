const characterImage = document.querySelector("#characterImage");
const itemButtons = document.querySelectorAll(".item-button");

const randomButton = document.querySelector("#randomButton");
const resetButton = document.querySelector("#resetButton");
const saveButton = document.querySelector("#saveButton");

// 코디 선택
function selectLook(button) {
  itemButtons.forEach((itemButton) => {
    itemButton.classList.remove("selected");
  });

  button.classList.add("selected");

  characterImage.src = button.dataset.image;
}

// 아이템 버튼
itemButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectLook(button);
  });
});

// 랜덤 코디
randomButton.addEventListener("click", () => {
  const randomIndex = Math.floor(
    Math.random() * itemButtons.length
  );

  selectLook(itemButtons[randomIndex]);
});

// 처음 상태
resetButton.addEventListener("click", () => {
  selectLook(itemButtons[0]);
});

// 저장 기능은 이후 구현
saveButton.addEventListener("click", () => {
  alert("이미지 저장 기능은 다음 단계에서 연결할게요!");
});