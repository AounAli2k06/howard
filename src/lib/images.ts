import type { GalleryImage } from '@/types'

// ALL 44 images — stored on Cloudinary CDN, mirrored in Supabase
// Cloud name: dbby4m78v | folder: howard-beach
const CDN = 'https://res.cloudinary.com/dbby4m78v/image/upload'

export const SITE_IMAGES: GalleryImage[] = [
  { id:'1',  src:`${CDN}/howard-beach/howard-beach/hbs_001.jpg`, alt:'Howard Beach Studios Wedding 2025',           width:1066, height:1600, category:'bride-groom',   createdAt:'2025-08-24' },
  { id:'2',  src:`${CDN}/howard-beach/howard-beach/hbs_002.jpg`, alt:'Wedding Photography NYC 2025',                width:1066, height:1600, category:'ceremony',       createdAt:'2025-08-24' },
  { id:'3',  src:`${CDN}/howard-beach/howard-beach/hbs_003.jpg`, alt:'Wedding Couple Queens NY 2025',               width:1066, height:1600, category:'bride-groom',   createdAt:'2025-08-24' },
  { id:'4',  src:`${CDN}/howard-beach/howard-beach/hbs_004.jpg`, alt:'Wedding Photography Howard Beach 2025',       width:1066, height:1600, category:'reception',      createdAt:'2025-08-24' },
  { id:'5',  src:`${CDN}/howard-beach/howard-beach/hbs_005.jpg`, alt:'Wedding Photography Queens NY',               width:2560, height:1707, category:'ceremony',       createdAt:'2020-02-27' },
  { id:'6',  src:`${CDN}/howard-beach/howard-beach/hbs_006.jpg`, alt:'Wedding Photography NYC Bride',               width:1500, height:1000, category:'bride-groom',   createdAt:'2020-02-27' },
  { id:'7',  src:`${CDN}/howard-beach/howard-beach/hbs_007.jpg`, alt:'Best Brooklyn Wedding Photographers',         width:1024, height:682,  category:'wedding-party',  createdAt:'2020-02-27' },
  { id:'8',  src:`${CDN}/howard-beach/howard-beach/hbs_008.jpg`, alt:'Wedding Reception NYC',                       width:1600, height:1064, category:'reception',      createdAt:'2020-02-27' },
  { id:'9',  src:`${CDN}/howard-beach/howard-beach/hbs_009.jpg`, alt:'Secret Proposal Photographer NYC',            width:1024, height:682,  category:'engagement',     createdAt:'2020-02-27' },
  { id:'10', src:`${CDN}/howard-beach/howard-beach/hbs_010.jpg`, alt:'Wedding Photography Howard Beach Studios',    width:880,  height:586,  category:'ceremony',       createdAt:'2020-02-27' },
  { id:'11', src:`${CDN}/howard-beach/howard-beach/hbs_011.jpg`, alt:'Wedding Couple NYC Portrait',                 width:1600, height:1066, category:'bride-groom',   createdAt:'2020-02-27' },
  { id:'12', src:`${CDN}/howard-beach/howard-beach/hbs_012.jpg`, alt:'Wedding Photography New York Preparation',    width:1024, height:682,  category:'preparation',    createdAt:'2020-02-27' },
  { id:'13', src:`${CDN}/howard-beach/howard-beach/hbs_013.jpg`, alt:'Bride and Groom Portrait NYC',                width:2560, height:1704, category:'bride-groom',   createdAt:'2020-02-27' },
  { id:'14', src:`${CDN}/howard-beach/howard-beach/hbs_014.jpg`, alt:'Engagement Photographers New York City',      width:1600, height:1064, category:'engagement',     createdAt:'2020-02-27' },
  { id:'15', src:`${CDN}/howard-beach/howard-beach/hbs_015.jpg`, alt:'Wedding Photography Queens Wedding Party',    width:1024, height:684,  category:'wedding-party',  createdAt:'2020-02-27' },
  { id:'16', src:`${CDN}/howard-beach/howard-beach/hbs_016.jpg`, alt:'Engagement Photographers NYC Couple',         width:1600, height:1066, category:'engagement',     createdAt:'2020-02-27' },
  { id:'17', src:`${CDN}/howard-beach/howard-beach/hbs_017.jpg`, alt:'Wedding Photographer Brooklyn Ceremony',      width:913,  height:609,  category:'ceremony',       createdAt:'2020-02-27' },
  { id:'18', src:`${CDN}/howard-beach/howard-beach/hbs_018.jpg`, alt:'Wedding Reception Photography NYC',           width:1024, height:684,  category:'reception',      createdAt:'2020-02-27' },
  { id:'19', src:`${CDN}/howard-beach/howard-beach/hbs_019.jpg`, alt:'Aerial Wedding Photography NYC',              width:1024, height:684,  category:'ceremony',       createdAt:'2020-02-27' },
  { id:'20', src:`${CDN}/howard-beach/howard-beach/hbs_020.jpg`, alt:'Wedding Photography Long Island Reception',   width:1024, height:682,  category:'reception',      createdAt:'2020-02-27' },
  { id:'21', src:`${CDN}/howard-beach/howard-beach/hbs_021.jpg`, alt:'Wedding Photography Packages New York',       width:1600, height:1066, category:'wedding-party',  createdAt:'2020-02-27' },
  { id:'22', src:`${CDN}/howard-beach/howard-beach/hbs_022.jpg`, alt:'Wedding Photography Packages NY First Look',  width:899,  height:599,  category:'first-look',     createdAt:'2020-02-27' },
  { id:'23', src:`${CDN}/howard-beach/howard-beach/hbs_023.jpg`, alt:'Wedding Couple Portrait NYC Groom',           width:1024, height:682,  category:'bride-groom',   createdAt:'2020-02-27' },
  { id:'24', src:`${CDN}/howard-beach/howard-beach/hbs_024.jpg`, alt:'Wedding Photography NY Ceremony',             width:1600, height:1064, category:'ceremony',       createdAt:'2020-02-27' },
  { id:'25', src:`${CDN}/howard-beach/howard-beach/hbs_025.jpg`, alt:'New York City Engagement Photographer',       width:1024, height:684,  category:'engagement',     createdAt:'2020-02-27' },
  { id:'26', src:`${CDN}/howard-beach/howard-beach/hbs_026.jpg`, alt:'Wedding Photography Studio New York',         width:1600, height:1066, category:'bride-groom',   createdAt:'2020-02-27' },
  { id:'27', src:`${CDN}/howard-beach/howard-beach/hbs_027.jpg`, alt:'Wedding Photographers in Brooklyn Fun',       width:1200, height:800,  category:'fun',            createdAt:'2020-02-27' },
  { id:'28', src:`${CDN}/howard-beach/howard-beach/hbs_028.jpg`, alt:'Wedding Photography Howard Beach Preparation',width:1600, height:1066, category:'preparation',    createdAt:'2020-02-27' },
  { id:'29', src:`${CDN}/howard-beach/howard-beach/hbs_029.jpg`, alt:'Wedding Day Photography NYC Ceremony',        width:1600, height:1065, category:'ceremony',       createdAt:'2020-02-27' },
  { id:'30', src:`${CDN}/howard-beach/howard-beach/hbs_030.jpg`, alt:'Wedding Photography Queens NY Wedding Party', width:1024, height:682,  category:'wedding-party',  createdAt:'2020-02-27' },
  { id:'31', src:`${CDN}/howard-beach/howard-beach/hbs_031.jpg`, alt:'Wedding Photography New York Reception',      width:1600, height:1065, category:'reception',      createdAt:'2020-02-27' },
  { id:'32', src:`${CDN}/howard-beach/howard-beach/hbs_032.jpg`, alt:'Engagement Photographers NYC Session',        width:1600, height:1065, category:'engagement',     createdAt:'2020-02-27' },
  { id:'33', src:`${CDN}/howard-beach/howard-beach/hbs_033.jpg`, alt:'Wedding Photography Brooklyn Preparation',    width:1600, height:1066, category:'preparation',    createdAt:'2020-02-27' },
  { id:'34', src:`${CDN}/howard-beach/howard-beach/hbs_034.jpg`, alt:'Wedding Photography NYC Fun Moments',         width:1600, height:1066, category:'fun',            createdAt:'2020-02-27' },
  { id:'35', src:`${CDN}/howard-beach/howard-beach/hbs_035.jpg`, alt:'Wedding Photography Howard Beach Reception',  width:909,  height:605,  category:'reception',      createdAt:'2020-02-27' },
  { id:'36', src:`${CDN}/howard-beach/howard-beach/hbs_036.jpg`, alt:'Wedding Photography Long Island Preparation', width:977,  height:649,  category:'preparation',    createdAt:'2020-02-27' },
  { id:'37', src:`${CDN}/howard-beach/howard-beach/hbs_037.jpg`, alt:'Wedding Couple Queens NY Ceremony',           width:1600, height:1066, category:'ceremony',       createdAt:'2020-02-27' },
  { id:'38', src:`${CDN}/howard-beach/howard-beach/hbs_038.jpg`, alt:'Wedding Photography NY Wedding Party',        width:1600, height:1066, category:'wedding-party',  createdAt:'2020-02-27' },
  { id:'39', src:`${CDN}/howard-beach/howard-beach/hbs_039.jpg`, alt:'Bride Portrait Photography NYC Preparation',  width:1600, height:1066, category:'preparation',    createdAt:'2020-02-27' },
  { id:'40', src:`${CDN}/howard-beach/howard-beach/hbs_040.jpg`, alt:'Wedding Photography Queens Reception',        width:1600, height:1066, category:'reception',      createdAt:'2020-02-27' },
  { id:'41', src:`${CDN}/howard-beach/howard-beach/hbs_041.jpg`, alt:'Wedding Photography NYC Bride Groom',         width:1600, height:1065, category:'bride-groom',   createdAt:'2020-02-27' },
  { id:'42', src:`${CDN}/howard-beach/howard-beach/hbs_042.jpg`, alt:'Wedding Photography Howard Beach Fun',        width:1600, height:1066, category:'fun',            createdAt:'2020-02-27' },
  { id:'43', src:`${CDN}/howard-beach/howard-beach/hbs_043.jpg`, alt:'Howard Beach Studios Wedding August 2025',    width:1600, height:1066, category:'bride-groom',   createdAt:'2025-08-09' },
  { id:'44', src:`${CDN}/howard-beach/howard-beach/hbs_044.jpg`, alt:'Wedding Photography Queens NY Final',         width:1280, height:853,  category:'ceremony',       createdAt:'2020-02-27' },
]

// Hero stays as the original WordPress URL (client said don't change it)
export const HERO_IMAGE = 'https://www.howardbeachstudios.com/wp-content/uploads/2020/02/OGUZ7410-scaled-1.jpg'
export const FEATURED_IMAGES = SITE_IMAGES.slice(0, 12)
