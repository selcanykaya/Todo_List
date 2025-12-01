// Sayfa yüklendiğinde çalışacak fonksiyon
document.addEventListener('DOMContentLoaded', function() {
  // Local Storage'dan verileri yükle
  loadFromLocalStorage();

  // Mevcut liste elemanlarına event listener ekle
  addCloseButtons();
  addClickListeners();

  // Enter tuşu ile ekleme yapabilme
  document.getElementById('task').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      newElement();
    }
  });
});

// Yeni element ekleme fonksiyonu
function newElement() {
  const taskInput = document.getElementById('task');
  const taskValue = taskInput.value.trim();

  // Boş kontrol
  if (taskValue === '') {
    showToast('error');
    return;
  }

  // Yeni li elementi oluştur
  const li = document.createElement('li');
  li.textContent = taskValue;

  // Close butonu ekle
  const span = document.createElement('span');
  span.className = 'close';
  span.textContent = '×';
  span.onclick = function() {
    removeElement(this);
  };

  li.appendChild(span);

  // Click ile yapıldı işaretleme
  li.onclick = function(e) {
    if (e.target.tagName !== 'SPAN') {
      toggleChecked(this);
    }
  };

  // Listeye ekle
  document.getElementById('list').appendChild(li);

  // Input'u temizle
  taskInput.value = '';

  // Toast bildirim göster
  showToast('success');

  // Local Storage'a kaydet
  saveToLocalStorage();
}

// Element silme fonksiyonu
function removeElement(element) {
  const li = element.parentElement;
  li.style.opacity = '0';
  setTimeout(function() {
    li.remove();
    saveToLocalStorage();
  }, 300);
}

// Yapıldı işaretleme fonksiyonu
function toggleChecked(element) {
  element.classList.toggle('checked');
  saveToLocalStorage();
}

// Toast bildirim gösterme fonksiyonu
function showToast(type) {
  const toastId = type === 'success' ? 'successToast' : 'errorToast';
  const toastElement = document.getElementById(toastId);

  $('.toast').toast('hide');

  $(toastElement).toast('show');
}

// Local Storage'a kaydetme fonksiyonu
function saveToLocalStorage() {
  const list = document.getElementById('list');
  const items = [];

  list.querySelectorAll('li').forEach(function(li) {
    const text = li.childNodes[0].textContent;
    const isChecked = li.classList.contains('checked');
    items.push({
      text: text,
      checked: isChecked
    });
  });

  localStorage.setItem('todoList', JSON.stringify(items));
}

// Local Storage'dan yükleme fonksiyonu
function loadFromLocalStorage() {
  const saved = localStorage.getItem('todoList');

  if (saved) {
    const items = JSON.parse(saved);
    const list = document.getElementById('list');

    // Mevcut listeyi temizle
    list.innerHTML = '';

    // Kaydedilmiş itemları ekle
    items.forEach(function(item) {
      const li = document.createElement('li');
      li.textContent = item.text;

      if (item.checked) {
        li.classList.add('checked');
      }

      // Close butonu ekle
      const span = document.createElement('span');
      span.className = 'close';
      span.textContent = '×';
      span.onclick = function() {
        removeElement(this);
      };

      li.appendChild(span);

      // Click ile yapıldı işaretleme
      li.onclick = function(e) {
        if (e.target.tagName !== 'SPAN') {
          toggleChecked(this);
        }
      };

      list.appendChild(li);
    });
  }
}

// Mevcut close butonlarına event listener ekleme
function addCloseButtons() {
  const closeButtons = document.getElementsByClassName('close');
  for (let i = 0; i < closeButtons.length; i++) {
    closeButtons[i].onclick = function() {
      removeElement(this);
    };
  }
}

// Mevcut liste elemanlarına click listener ekleme
function addClickListeners() {
  const listItems = document.querySelectorAll('#list li');
  listItems.forEach(function(li) {
    li.onclick = function(e) {
      if (e.target.tagName !== 'SPAN') {
        toggleChecked(this);
      }
    };
  });
}
