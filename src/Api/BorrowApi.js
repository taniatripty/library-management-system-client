export const Borrowbookpromise = (email, accessToken) => {
  return fetch(`https://library-management-system-server-blush.vercel.app/borrowbooks?email=${email}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`, 
    },
  }).then(res => res.json());
};
