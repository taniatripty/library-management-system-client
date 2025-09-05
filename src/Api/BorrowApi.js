export const Borrowbookpromise = (email, accessToken) => {
  return fetch(`http://localhost:3000/borrowbooks?email=${email}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`, 
    },
  }).then(res => res.json());
};
