interface RandomUser {
  name: {
    first: string;
    last: string;
  };
  gender: string;
  dob: {
    age: number;
  };
  location: {
    city: string;
  };
  email: string;
  picture: {
    large: string;
  };
}


const btn = document.getElementById('btn') as HTMLButtonElement;
const random = document.getElementById('random') as HTMLElement;

const getRandomUser = (): void => {
  fetch('https://randomuser.me/api/')
    .then(res => res.json())
    .then((data: { results: RandomUser[] }) => {
      random.innerHTML = data.results.map((item: RandomUser) => `
        <div class='person'>
          <img src='${item.picture.large}' />
          <h4>First Name: ${item.name.first}</h4>
          <h4>Last Name: ${item.name.last}</h4>
          <h4>Gender: ${item.gender}</h4>
          <h4>Age: ${item.dob.age}</h4>
          <h4>City: ${item.location.city}</h4>
          <h4>Email: ${item.email}</h4>
        </div>
      `).join('');
    });
};


btn.addEventListener('click', getRandomUser);