const fs = require('fs');

const files = [
  {
    name: 'LandingPage.html',
    url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ6Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpZCiVodG1sXzA5YWJkNzkwYmM4OTQ0Njg5NDE2MTNmZmE0ZDM3MjA4EgoSBhCQz6vcBRgBkgEjCgpwcm9qZWN0X2lkEhVCEzkxODQxMTEyNDc3MTczNTY4Mjk&filename=&opi=89354086'
  },
  {
    name: 'HowItWorks.html',
    url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ6Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpZCiVodG1sXzNkODY0MWQ1MGYyMjRhM2Y5MTU2YmFhZjViODU5ZmQ1EgoSBhCQz6vcBRgBkgEjCgpwcm9qZWN0X2lkEhVCEzkxODQxMTEyNDc3MTczNTY4Mjk&filename=&opi=89354086'
  },
  {
    name: 'RegistrationGuide.html',
    url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ6Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpZCiVodG1sXzVjYTg1Mjg5NTViNDRlODlhNjliM2Y1M2JjZDE3NzY4EgoSBhCQz6vcBRgBkgEjCgpwcm9qZWN0X2lkEhVCEzkxODQxMTEyNDc3MTczNTY4Mjk&filename=&opi=89354086'
  },
  {
    name: 'ElectionTimeline.html',
    url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ6Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpZCiVodG1sX2QzMzQ4NzcyZGRmOTQxYWRhNzUyZTMyYjliYTY5MGJiEgoSBhCQz6vcBRgBkgEjCgpwcm9qZWN0X2lkEhVCEzkxODQxMTEyNDc3MTczNTY4Mjk&filename=&opi=89354086'
  }
];

async function downloadFiles() {
  for (const file of files) {
    console.log(`Downloading ${file.name}...`);
    try {
      const response = await fetch(file.url);
      const text = await response.text();
      fs.writeFileSync(`c:/Users/Om/OneDrive/Desktop/Election Process Education/${file.name}`, text);
      console.log(`Saved ${file.name}`);
    } catch (err) {
      console.error(`Failed to download ${file.name}:`, err);
    }
  }
}

downloadFiles();
