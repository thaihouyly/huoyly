const blogs = [
{
    image:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    date:"July 10, 2023",
    title:"Color, Scale, Material Switches"
},
{
    image:"https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
    date:"July 10, 2023",
    title:"Slim James Endurance Long Racing Training SwimSuits"
},
{
    image:"https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    date:"July 10, 2023",
    title:"Slim James Endurance Long Racing Training SwimSuits"
},
{
    image:"https://images.unsplash.com/photo-1504593811423-6dd665756598",
    date:"July 10, 2023",
    title:"Slim James Endurance Long Racing Training SwimSuits"
},
{
    image:"https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
    date:"July 10, 2023",
    title:"Slim James Endurance Long Racing Training SwimSuits"
},
{
    image:"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f",
    date:"July 10, 2023",
    title:"Slim James Endurance Long Racing Training SwimSuits"
},
{
    image:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    date:"July 10, 2023",
    title:"Slim James Endurance Long Racing Training SwimSuits"
},
{
    image:"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f",
    date:"July 10, 2023",
    title:"Slim James Endurance Long Racing Training SwimSuits"
},
{
    image:"https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
    date:"July 10, 2023",
    title:"Slim James Endurance Long Racing Training SwimSuits"
}
];

const blogGrid = document.getElementById("blogGrid");

blogs.forEach(blog => {
    blogGrid.innerHTML += `
        <div class="card">
            <img src="${blog.image}" alt="">
            <div class="date">${blog.date}</div>
            <h3>${blog.title}</h3>
        </div>
    `;
});