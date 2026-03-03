let movies = [
  { id: "P01", name: "Avengers", time: "18:00", price: 90000 },
  { id: "P02", name: "Spider Man", time: "20:00", price: 85000 },
  { id: "P03", name: "Batman", time: "16:30", price: 75000 }
];

function isValidTime(time) {
  let regex = /^([01]\d|2[0-3]):([0-5]\d)$/;
    return regex.test(time);
}

function showMovies() {
  if (movies.length === 0) {
      console.log("Danh sách phim trống.");
    return;
  }

      console.log("===== DANH SÁCH PHIM =====");
      movies.forEach(movie => {
        console.log(`ID: ${movie.id} | Tên: ${movie.name} | Giờ: ${movie.time} | Giá: ${movie.price} VND`);
      });
}

function addMovie() {
  let id = prompt("Nhập ID phim:");
   if (movies.some(m => m.id === id)) {
      console.log("ID phim đã tồn tại, vui lòng chọn ID khác.");
      return;
    }

  let name = prompt("Nhập tên phim:");
    if (movies.some(m => m.name.toLowerCase() === name.toLowerCase())) {
        console.log("Tên phim đã có trong hệ thống.");
        return;
      }

      let time = prompt("Nhập thời gian chiếu (hh:mm):");
      if (!isValidTime(time)) {
        console.log("Thời gian chiếu không hợp lệ. Định dạng là 'hh:mm'.");
        return;
      }

      let price = Number(prompt("Nhập giá vé:"));
      if (isNaN(price) || price <= 0) {
        console.log("Giá vé phải là số và lớn hơn 0.");
        return;
      }

      movies.push({ id, name, time, price });
      console.log(`Đã thêm phim: ${name}`);
    }

function deleteMovie() {
  let name = prompt("Nhập tên phim cần xóa:");
  let index = movies.findIndex(m => m.name.toLowerCase() === name.toLowerCase());

    if (index === -1) {
      console.log("Tên phim không tồn tại.");
      return;
    }

  let confirmDelete = confirm(`Bạn có chắc chắn muốn xóa phim: ${name}?`);
    if (confirmDelete) {
      movies.splice(index, 1);
      console.log("Xóa phim thành công!");
  }
}

function updateMovie() {
  let name = prompt("Nhập tên phim cần cập nhật:");
  let movie = movies.find(m => m.name.toLowerCase() === name.toLowerCase());

    if (!movie) {
      console.log("Tên phim không tồn tại!");
      return;
    }

      let newTime = prompt("Nhập thời gian chiếu mới (hh:mm):");
      if (!isValidTime(newTime)) {
        console.log("Thời gian chiếu không hợp lệ. Định dạng là 'hh:mm'.");
        return;
      }

      let newPrice = Number(prompt("Nhập giá vé mới:"));
      if (isNaN(newPrice) || newPrice <= 0) {
        console.log("Giá vé phải là số và lớn hơn 0.");
        return;
      }

      movie.time = newTime;
      movie.price = newPrice;
      console.log(`Đã cập nhật phim: ${movie.name}`);
    }

function searchMovie() {
  let choice = prompt("1. Tìm theo tên\n2. Tìm theo thời gian");

  if (choice == "1") {
  
  }

function filterByTime() {
    
}

function calculateTotal() {
    let total = movies.reduce((sum, movie) => sum + movie.price, 0);
    console.log(`Tổng số tiền của vé phim hiện tại là: ${total} VND`);
}

function sortByPrice() {
  let choice = prompt("1. Tăng dần\n2. Giảm dần");

  if (choice == "1") {
      movies.sort((a, b) => a.price - b.price);
  } else if (choice == "2") {
      movies.sort((a, b) => b.price - a.price);
  }

  showMovies();
}

function SearchByPriceRange() {
    
}

function mainMenu() {
    let choice;
    do {
    choice = prompt(`
1. Hiển thị danh sách phim
2. Thêm phim
3. Xóa phim
4. Cập nhật phim
5. Tìm phim
6. Lọc phim theo thời gian
7. Tính tổng tiền
8. Sắp xếp theo giá
9. Tìm theo khoảng giá
0. Thoát
        `);

        switch (choice) {
          case "1": showMovies(); break;
          case "2": addMovie(); break;
          case "3": deleteMovie(); break;
          case "4": updateMovie(); break;
          case "5": searchMovie(); break;
          case "6": filterByTime(); break;
          case "7": calculateTotal(); break;
          case "8": sortByPrice(); break;
          case "9": searchByPriceRange(); break;
          case "0": console.log("Thoát chương trình."); break;
          default: console.log("Lựa chọn không hợp lệ!");
        }

      } while (choice !== "0");
    }

    mainMenu();
