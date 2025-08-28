import React, { useEffect, useState } from "react";
import { db } from "../../firebase";
import { collection, getDocs } from "firebase/firestore";
import Sidebar from "../../component/admin/Sidebar";
import Header from "../../component/admin/Header";
import PageTitle from "../../component/admin/PageTitle";
import Footer from "../../component/admin/Footer";

const AdminUser = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Format timestamp function
  const formatTimestamp = (timestamp) => {
    if (timestamp?.seconds) {
      const date = new Date(timestamp.seconds * 1000);
      return date.toLocaleString("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      });
    }
    return "N/A";
  };

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const usersCollection = collection(db, "users");
        const usersSnapshot = await getDocs(usersCollection);
        const userList = usersSnapshot.docs.map((doc) => {
          const userData = doc.data();
          return {
            id: doc.id,
            name: userData.name || "N/A",
            email: userData.email,
            loginMethod: userData.loginMethod || (userData.password ? "Email/Password" : "Unknown"),
            createdAt: userData.createdAt ? formatTimestamp(userData.createdAt) : "N/A",
            recentLogin: userData.recentLogin ? formatTimestamp(userData.recentLogin) : "N/A",
          };
        });

        setUsers(userList);
      } catch (error) {
        console.error("Error fetching users:", error);
        setError("Failed to fetch users. Check console for details.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div>
      <Sidebar />
      <Header />
      <div className="pc-container">
        <div className="pc-content">
          <PageTitle title="View Users" />
          <br />

          <div className="card">
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table align-middle mb-0 table-hover table-centered">
                  <thead className="bg-light-subtle">
                    <tr style={{ textAlign: "center" }}>
                      <th>#</th>
                      <th>Username</th>
                      <th>Email</th>
                      <th>Login Method</th>
                      <th>Account Created</th>
                      <th>Last Login</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading && (
                      <tr>
                        <td colSpan="6" className="text-center py-4">
                          <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Loading...</span>
                          </div>
                        </td>
                      </tr>
                    )}
                    {error && (
                      <tr>
                        <td colSpan="6" className="text-center text-danger py-4">
                          {error}
                        </td>
                      </tr>
                    )}
                    {users.length > 0 ? (
                      users.map((user, index) => (
                        <tr key={user.id} style={{ textAlign: "center" }}>
                          <td>{index + 1}</td>
                          <td>{user.name}</td>
                          <td>{user.email}</td>
                          <td>
                            <span className={`badge ${
                              user.loginMethod === "Google" 
                                ? "bg-danger" 
                                : user.loginMethod === "Email/Password" 
                                  ? "bg-primary" 
                                  : "bg-secondary"
                            } text-white`}>
                              {user.loginMethod}
                            </span>
                          </td>
                          <td>{user.createdAt}</td>
                          <td>{user.recentLogin}</td>
                        </tr>
                      ))
                    ) : (
                      !loading && !error && (
                        <tr>
                          <td colSpan="6" className="text-center py-4">
                            No users found
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default AdminUser;