class Search {
    constructor() {
        this.keyword = document.getElementById("keyword");
        this.year = document.getElementById("year");
        this.books = document.querySelectorAll(".book");

        this.keyword.addEventListener("keyup", () => this.filter());

        document.querySelectorAll("input[name='filter']").forEach(radio => {
            radio.addEventListener("change", () => {
                this.showYearInput();
                this.filter();
            });
        });

        if (this.year) {
            this.year.addEventListener("keyup", () => this.filter());
        }

        this.showYearInput();
    }

    getFilter() {
        return document.querySelector("input[name='filter']:checked").value;
    }

    showYearInput() {
        if (!this.year) return;

        if (this.getFilter() === "titleyear") {
            this.year.style.display = "block";
        } else {
            this.year.style.display = "none";
            this.year.value = "";
        }
    }

    filter() {
        const keyword = this.keyword.value.toLowerCase();
        const filter = this.getFilter();

        this.books.forEach(book => {

            const title = book.querySelector(".title").textContent.toLowerCase();
            const author = book.querySelector(".author").textContent.toLowerCase();
            const publisher = book.querySelector(".publisher").textContent.toLowerCase();
            const year = book.querySelector(".year").textContent.toLowerCase();

            let cocok = false;

            if (filter === "title") {
                cocok = title.includes(keyword);
            }

            else if (filter === "author") {
                cocok = author.includes(keyword);
            }

            else if (filter === "publisher") {
                cocok = publisher.includes(keyword);
            }

            else if (filter === "titleyear") {

                const tahun = this.year.value.toLowerCase();

                cocok = title.includes(keyword);

                if (tahun !== "") {
                    cocok = cocok && year.includes(tahun);
                }
            }

            if (cocok) {
                book.style.display = "block";
            } else {
                book.style.display = "none";
            }

        });
    }
}

new Search();