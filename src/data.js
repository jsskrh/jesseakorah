import musicLibrary from "./musicLibrary";
import _ from "lodash";

const artists = Object.values(_.groupBy(musicLibrary, "Artist"));
const artistHours = artists.map((artist) => {
  const artistName = artist[0].Artist;
  var listeningTime = 0;
  artist.map((song) => {
    var songTime = song.Time * song.Plays;
    return (listeningTime += songTime);
  });
  return { name: artistName, time: listeningTime };
});
const mostListened = [...artistHours].sort((a, b) => b.time - a.time);
const mostListened10 = mostListened.slice(0, 10);

const data = {
  devList: [
    { title: "JavaScript", info: "Language" },
    { title: "TypeScript", info: "Language" },
    { title: "Golang", info: "Language" },
    { title: "Python", info: "Language" },
    { title: "C#", info: "Language" },
    { title: "AWS", info: "Cloud" },
    { title: "Node.js", info: "Framework" },
    { title: "ReactJS", info: "Framework" },
    { title: "Next.js", info: "Framework" },
    { title: "Vue.js", info: "Framework" },
    { title: "Three.js", info: "Library" },
    { title: "React Native", info: "Framework" },
    { title: "Expo", info: "Framework" },
    { title: "Redux", info: "Library" },
    { title: "Redux Toolkit", info: "Library" },
    { title: "Express.js", info: "Framework" },
    { title: "NestJS", info: "Framework" },
    { title: "mongoDB", info: "Database" },
    { title: "Mongoose", info: "Library" },
    { title: "Firebase", info: "Database" },
    { title: "PostgreSQL", info: "Database" },
    { title: "jQuery", info: "Library" },
    { title: "TailwindCSS", info: "Framework" },
    { title: "Bootstrap", info: "Framework" },
    { title: "Semantic UI", info: "Framework" },
    { title: "Blazor", info: "Framework" },
    { title: "Wordpress", info: "CMS" },
    { title: "Sanity", info: "CMS" },
  ],
  cloudList: [
    { title: "EC2", info: "Compute" },
    { title: "Lambda", info: "Compute" },
    { title: "S3", info: "Storage" },
    { title: "ECS", info: "Container Orchestration" },
    { title: "EKS", info: "Container Orchestration" },
    { title: "CloudFront", info: "CDN" },
    { title: "RDS", info: "Database" },
    { title: "DynamoDB", info: "Database" },
    { title: "API Gateway", info: "Networking" },
    { title: "CloudWatch", info: "Monitoring" },
    { title: "IAM", info: "Security" },
    { title: "Cognito", info: "Authentication" },
    { title: "SQS", info: "Messaging" },
    { title: "SNS", info: "Messaging" },
    { title: "Docker", info: "Tool" },
    { title: "Git", info: "Tool" },
    { title: "Github Actions", info: "Tool" },
  ],
  musicList: mostListened10,
  projectsList: {
    designDevelop: [
      {
        title: "Wasshh mobile",
        year: "2025",
        type: "Product",
        link: "https://www.wasshh.com/",
        image: "https://placehold.co/185x115",
        disabled: false,
      },
      {
        title: "Liberty Link",
        year: "2025",
        type: "Client",
        link: "https://www.libertylinkplus.com/",
        image: "https://placehold.co/185x115",
        disabled: false,
      },
      {
        title: "SICA",
        year: "2025",
        type: "Client",
        link: "https://sica-green.vercel.app/",
        image: "https://placehold.co/185x115",
        disabled: false,
      },
      {
        title: "Proxze Channels",
        year: "2024",
        type: "Professional",
        link: "https://www.proxze.com",
        image: "https://placehold.co/185x115",
        disabled: false,
      },
      {
        title: "Proxze Enterprise",
        year: "2024",
        type: "Professional",
        link: "https://www.proxze.com",
        image: "https://placehold.co/185x115",
        disabled: false,
      },
      {
        title: "Wasshh",
        year: "2023",
        type: "Product",
        link: "https://www.wasshh.com/",
        image: "https://placehold.co/185x115",
        disabled: false,
      },
      {
        title: "Proxze",
        year: "2023",
        type: "Professional",
        link: "https://www.proxze.com",
        image: "https://placehold.co/185x115",
        disabled: false,
      },
      {
        title: "Silky Touch",
        year: "2022",
        type: "Client",
        link: "https://silkytouchemporium.com",
        image: "/images/LuxuryStoreApp.png",
        disabled: false,
      },
    ],

    develop: [
      {
        title: "Regel Technology",
        year: "2025",
        type: "Professional",
        link: "https://www.regeltechnology.com/",
        image: "https://placehold.co/185x115",
        disabled: false,
      },
      {
        title: "Proxze mobile",
        year: "2025",
        type: "Professional",
        link: "https://www.proxze.com",
        image: "https://placehold.co/185x115",
        disabled: false,
      },
      {
        title: "Proxze Business",
        year: "2024",
        type: "Professional",
        link: "https://www.proxze.com",
        image: "https://placehold.co/185x115",
        disabled: false,
      },
      {
        title: "Pastelar AI",
        year: "2024",
        type: "Client",
        link: "https://nkiru.com",
        image: "https://placehold.co/185x115",
        disabled: false,
      },
      {
        title: "Nkiru",
        year: "2024",
        type: "Professional",
        link: "https://nkiru.com",
        image: "https://placehold.co/185x115",
        disabled: false,
      },
      {
        title: "Splitmulti",
        year: "2023",
        type: "Professional",
        link: "https://splitmulti.com",
        image: "https://placehold.co/185x115",
        disabled: false,
      },
      {
        title: "Museum of Candy",
        year: "2020",
        type: "Personal",
        link: "https://jsskrh.github.io/museum-of-candy/",
        image: "/images/MuseumOfCandy.png",
        disabled: false,
      },
    ],

    playground: [
      {
        title: "Pokemon game",
        year: "2022",
        type: "Personal",
        link: "https://pokemon-game-171122.netlify.app",
        image: "/images/PokemonGame.png",
        disabled: false,
      },
      {
        title: "Floating Island Portal",
        year: "2022",
        type: "Personal",
        link: "https://floating-island-portal.netlify.app/",
        image: "/images/FloatingIslandPortal.png",
        disabled: false,
      },
      {
        title: "Patatap clone",
        year: "2020",
        type: "Personal",
        link: "https://patatap-clone-jsskrh.netlify.app",
        image: "/images/PatatapClone.png",
        disabled: false,
      },
      {
        title: "Color Matching Game",
        year: "2020",
        type: "Personal",
        link: "https://jsskrh.github.io/color-matching-game/",
        image: "/images/ColorMatchingGame.png",
        disabled: false,
      },
    ],
  },
};

export default data;
