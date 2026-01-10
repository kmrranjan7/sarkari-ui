export async function getUserProfile() {
    const token = localStorage.getItem("token");
  
    const res = await fetch("http://localhost:8080/user/profile", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  
    if (res.status === 401) throw new Error("Please login first");
    if (res.status === 403) throw new Error("You are not authorized");
  
    return res.json();
  }