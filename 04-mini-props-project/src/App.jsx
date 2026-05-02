import React from "react";
import Card from "./components/Card";

const App = () => {
  const jobs = [
    {
      brandLogo: "https://www.google.com/imgres?q=google%20logo&imgurl=https%3A%2F%2Fmedia.wired.com%2Fphotos%2F5926ffe47034dc5f91bed4e8%2Fmaster%2Fpass%2Fgoogle-logo.jpg&imgrefurl=https%3A%2F%2Fwww.wired.com%2F2015%2F09%2Fgoogles-new-logo-trying-really-hard-look-friendly%2F&docid=xcfO8huj4InxHM&tbnid=fsq4c8OwwBnEEM&vet=12ahUKEwinp4bvu4GUAxU-zDgGHQupAbcQnPAOegQIFxAB..i&w=1604&h=802&hcb=2&ved=2ahUKEwinp4bvu4GUAxU-zDgGHQupAbcQnPAOegQIFxAB",
      companyName: "Google",
      datePosted: "5 days ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$25/hr",
      location: "Kathmandu",
    },
    {
      brandLogo: "https://static.vecteezy.com/system/resources/previews/014/018/561/non_2x/amazon-logo-on-transparent-background-free-vector.jpg",
      companyName: "Amazon",
      datePosted: "2 weeks ago",
      post: "Backend Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$40/hr",
      location: "Dhangadhi",
    },
    {
      brandLogo: "https://www.google.com/imgres?q=microsoft%20logo&imgurl=https%3A%2F%2Fcdn-dynmedia-1.microsoft.com%2Fis%2Fimage%2Fmicrosoftcorp%2FRWCZER-Legal-IP-Trademarks-CP-MS-logo-740x417-1%3Fwid%3D406%26hei%3D230%26fit%3Dcrop%26resSharp%3D1&imgrefurl=https%3A%2F%2Fwww.microsoft.com%2Fen-us%2Flegal%2Fintellectualproperty%2Ftrademarks&docid=Hf7XicAZLz4kUM&tbnid=sSTrs9QXulM10M&vet=12ahUKEwiLr8OJvIGUAxVGyjgGHbdTIdEQnPAOegQIGxAB..i&w=406&h=230&hcb=2&ved=2ahUKEwiLr8OJvIGUAxVGyjgGHbdTIdEQnPAOegQIGxAB",
      companyName: "Microsoft",
      datePosted: "1 week ago",
      post: "Full Stack Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$35/hr",
      location: "Lalitpur",
    },
    {
      brandLogo: "https://www.google.com/imgres?q=netflix%20logo&imgurl=https%3A%2F%2Fwww.citypng.com%2Fpublic%2Fuploads%2Fpreview%2Fnetflix-vector-flat-logo-735811696261671nhzlvgcmyf.png&imgrefurl=https%3A%2F%2Fwww.citypng.com%2Fphoto%2F2291%2Fnetflix-vector-flat-logo&docid=MUq0qRjeYnT-SM&tbnid=Xx6ydh61x4g1VM&vet=12ahUKEwi8-tGVvIGUAxUknmMGHZXBG9oQnPAOegQIFxAB..i&w=800&h=800&hcb=2&ved=2ahUKEwi8-tGVvIGUAxUknmMGHZXBG9oQnPAOegQIFxAB",
      companyName: "Netflix",
      datePosted: "10 days ago",
      post: "UI/UX Designer",
      tag1: "Part Time",
      tag2: "Senior Level",
      pay: "$30/hr",
      location: "Bhaktapur",
    },
    {
      brandLogo: "https://pngimg.com/uploads/meta/meta_PNG12.png",
      companyName: "Meta",
      datePosted: "3 days ago",
      post: "React Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$28/hr",
      location: "Pokhara",
    },
    {
      brandLogo: "https://www.google.com/imgres?q=tesla%20logo&imgurl=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Fe%2Fe8%2FTesla_logo.png%2F1280px-Tesla_logo.png&imgrefurl=https%3A%2F%2Fcommons.wikimedia.org%2Fwiki%2FFile%3ATesla_logo.png&docid=pfVql3hfoHEWTM&tbnid=4ZayhpPlzhMP5M&vet=12ahUKEwjO1_CgvIGUAxUUxDgGHeH0L-8QnPAOegQIFhAB..i&w=1280&h=1280&hcb=2&ved=2ahUKEwjO1_CgvIGUAxUUxDgGHeH0L-8QnPAOegQIFhAB",
      companyName: "Tesla",
      datePosted: "4 weeks ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$45/hr",
      location: "Kathmandu",
    },
    {
      brandLogo: "https://www.google.com/imgres?q=spotify%20logo&imgurl=https%3A%2F%2Fmedia.designrush.com%2Finspirations%2F757501%2Fconversions%2FBDA-preview.jpg&imgrefurl=https%3A%2F%2Fwww.designrush.com%2Fbest-designs%2Flogo%2Fspotify-logo&docid=nrGvCuYLY-C1UM&tbnid=j276xKSTgqRSnM&vet=12ahUKEwiH07OtvIGUAxWCzzgGHZpsJV4QnPAOegQIExAB..i&w=683&h=410&hcb=2&ved=2ahUKEwiH07OtvIGUAxWCzzgGHZpsJV4QnPAOegQIExAB",
      companyName: "Spotify",
      datePosted: "6 days ago",
      post: "Mobile App Developer",
      tag1: "Part Time",
      tag2: "Mid Level",
      pay: "$32/hr",
      location: "Biratnagar",
    },
    {
      brandLogo: "https://www.google.com/imgres?q=adobe%20logo&imgurl=https%3A%2F%2Fplatform.theverge.com%2Fwp-content%2Fuploads%2Fsites%2F2%2Fchorus%2Fuploads%2Fchorus_asset%2Ffile%2F24760594%2FAdobe_wordmark.jpg%3Fquality%3D90%26strip%3Dall%26crop%3D7.8125%2C0%2C84.375%2C100&imgrefurl=https%3A%2F%2Fwww.theverge.com%2F2023%2F6%2F29%2F23778307%2Fadobe-logo-wordmark-ai-marketing&docid=uaMF6bLvuvm1XM&tbnid=YCCzEo-p5DC5qM&vet=12ahUKEwimkrG5vIGUAxWCzDgGHafoD78QnPAOegQIIhAB..i&w=1613&h=1080&hcb=2&ved=2ahUKEwimkrG5vIGUAxWCzDgGHafoD78QnPAOegQIIhAB",
      companyName: "Adobe",
      datePosted: "2 days ago",
      post: "Graphic Designer",
      tag1: "Part Time",
      tag2: "Junior Level",
      pay: "$22/hr",
      location: "Butwal",
    },
    {
      brandLogo: "https://www.google.com/imgres?q=uber%20logo&imgurl=https%3A%2F%2Fwww.logo.wine%2Fa%2Flogo%2FUber%2FUber-Logo.wine.svg&imgrefurl=https%3A%2F%2Fwww.logo.wine%2Flogo%2FUber&docid=VkvMqPY1DA9h2M&tbnid=ZricOx25v4FZuM&vet=12ahUKEwiZ5YnCvIGUAxUIxjgGHQ12LIcQnPAOegQIGxAB..i&w=1200&h=800&hcb=2&ved=2ahUKEwiZ5YnCvIGUAxUIxjgGHQ12LIcQnPAOegQIGxAB",
      companyName: "Uber",
      datePosted: "3 weeks ago",
      post: "Data Analyst",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$27/hr",
      location: "Chitwan",
    },
    {
      brandLogo: "https://in.pinterest.com/pin/hd-airbnb-logo-with-symbol-sign-icon-png-image--261701428340530648/",
      companyName: "Airbnb",
      datePosted: "8 days ago",
      post: "DevOps Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$38/hr",
      location: "Kathmandu",
    },
  ];

  return (
    <div className="parent items-center bg-black min-h-screen p-4 flex flex-wrap gap-y-10 justify-center ">
      
      {jobs.map((elem, idx) => {
        return (
          <div key={idx}>
            <Card
              brandLogo={elem.brandLogo}
              companyName={elem.companyName}
              datePosted={elem.datePosted}
              post={elem.post}
              tag1={elem.tag1}
              tag2={elem.tag2}
              pay={elem.pay}
              location={elem.location}
            />
          </div>
        );
      })}
    </div>
  );
};

export default App;
