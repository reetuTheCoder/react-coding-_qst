export async function fakeAuthAPI(email, password) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: 1,
        name: "John Doe",
        email,
        avatar: "https://i.pravatar.cc/150",
      });
    }, 1000);
  });
}