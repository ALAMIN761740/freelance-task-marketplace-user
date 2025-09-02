// import React from 'react';
// import { data } from 'react-router';

// const Users = ({ usersPromise }) => {

//     const initialUsers = data(usersPromise);
//     console.log('initial users', initialUsers);


//     const handleAddUser = e => {
//         e.preventDefault();
//         const name = e.target.name.value;
//         const email = e.target.email.value;
//         const newUser = { name, email };
//         console.log('User added:', newUser);

//         // create user in the database
//         fetch('http://localhost:3000/users', {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json'
//             },
//             body: JSON.stringify(newUser)
//         })
//             .then(res => res.json())
//             .then(data => {
//                 console.log('data after creating user in the database', data);
//                 if (data.insertedId) {
//                     alert('User added successfully');
//                     e.target.reset();
//                 } else {
//                     alert('Failed to add user');
//                 }
//             });
//     };

//     return (
//         <div>
//             {/* add user form */}
//             <div>
//                 <form onSubmit={handleAddUser}>
//                     <input type="text" name="name"  />
//                     <br />
//                     <input type="email" name="email" />
//                     <br />
//                     <input type="submit" value="ADD USER" />
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default Users;