class LibraryItem
{
    constructor(title,id,isAvailable)
    {
this.title=title;
this.id=id;
this.isAvailable =true;
}
checkout()
{
    if(this.isAvailable)
    {
        console.log(`This book is avaiable to checkout ${this.title}`);
    }
      else
      {
        console.log (`Not available ${this.title}`);
    }
}

returnItem()
{
    if(!this.isAvailable)

        {console.log("Nothing to return");}

        else 
        {console.log("Thankyou for returning");}
}


}

class Book extends LibraryItem
{
    constructor(title,id,author,genre)
    {
        super (title,id);
        this.author=author;
        this.genre=genre;

    }

}

class DVD extends LibraryItem
{
    constructor(title,id,director,duration)
    {
        super(title,id);
        this.director=director;
        this.duration=duration;
    }
}

class Magzine extends LibraryItem
{
    constructor(title,id,issueNumber,publisher)
   {

      super(title,id);
        this.issueNumber=issueNumber;
        this.publisher=publisher;
   }     
}

let book=new Book("Cat in the Hat",25,"Dr.Seuse","KidsBook");
console.log(book);

book.returnItem();
book.checkout();

let dvd=new DVD("Kalki",45,"Rama",90);
console.log(dvd);

dvd.returnItem()
dvd.checkout();

let magazine =new Magzine("The Receipe Book",34,35,"Nisha");
console.log(magazine);

magazine.returnItem();
magazine.checkout();








     
