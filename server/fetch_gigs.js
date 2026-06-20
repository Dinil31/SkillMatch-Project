fetch('http://localhost:5000/api/gigs?workerId=6a0fdc6c11b4207c90156133')
  .then(res => res.json())
  .then(data => {
      console.log('Response data:', JSON.stringify(data, null, 2));
  })
  .catch(err => {
      console.error(err);
  });
