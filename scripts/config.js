// Edit asset URLs, case titles, ticket rows, and descriptions here.
'use strict';
const CF='https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/',R2='https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/';
const HX=u=>'https://images.higgs.ai/?default=1&output=webp&url='+encodeURIComponent(u)+'&w=2048&q=85';
// The old character clip is intentionally disabled; use the identity-safe zoom transition.
const assets={plate:'assets/images/niklaus-hero.png',casePlate:HX(CF+'hf_20261111_001031_4a7c3fd9-2168-4219-9736-096a17bbb0e2.png'),cut:'assets/images/niklaus-cutout.png',badge:'https://images.higgs.ai/?default=1&output=webp&url='+encodeURIComponent(CF+'hf_20261111_001143_65c037e6-0768-4b12-9f17-17be132ce16b.png')+'&w=1200&q=85',trans:null};
const cases=[{video:'vell-lookbook.mp4',title:'VELL LOOKBOOK',rows:['STUDIO VELL','E-COMMERCE','2026'],key:'// vell lookbook',text:'— a runway lookbook where every look steps forward on scroll and the cart follows along.'},{video:'vasari-vhs-hero.mp4',title:'VASARI SHELF',rows:['VASARI ARCHIVE','PORTFOLIO','2026'],key:'// vasari shelf',text:'— a director’s archive told as a shelf of tapes: pull one out and its story plays.'},{video:'living-portrait-hero.mp4',title:'MINA PORTRAIT',rows:['MINA 3D','PERSONAL SITE','2025'],key:'// mina portrait',text:'— a 3D creator’s homepage where the portrait follows your cursor and pulls faces.'}];

