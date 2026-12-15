import { Graph } from "schema-dts";

export type Link ={
  
    title: string;
   path: string
}



export type PageData ={
  
    title: string;
   path?: string
   subTitles?: Link[]
}

export type SongType = {
  id: string;
  songTitle: string;
  album: string;
  audio: string;
  active: boolean;
};

export type SongInfo = {
  animationPercentage: number;
  currentTime: number;
  duration: number;
};


const PROD_URL= "https://seattlequeersupport.org"

const websiteData: {pages:PageData[], websiteTitle:string, jsonLD: Graph}= {
  pages: [
    {
      title: "Home",
      path:"/",
    },

    {
      title: "About",
            path:"/about",

    },

    {
      title: "Shows",
    },

  ],

  websiteTitle: "Beefeetees",
  jsonLD:{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${PROD_URL}/#organization`,
      name: "BeeFeeTees",
      url: PROD_URL,
      //logo: `${PROD_URL}/logo.png`,  TBD
    },
    {
      "@type": "WebSite",
      "@id": `${PROD_URL}/#website`,
      name: "BeeFeeTees",
      url: PROD_URL,
     
    },
  ],
}
};

export default websiteData;
