import React from "react";
import axios from "axios";
import "./App.css";
import RightContent from "./compenents/RightContent";

class App extends React.Component {
  state = {
    user: null,
    fullName: "",
    img: "",

    // State untuk Mengontrol Tampilan Kanan
    activeTab: "Contact",
  };
  componentDidMount() {
    this.fetchUser();
  }

  fetchUser = () => {
    axios
      .get("https://randomuser.me/api/")
      .then((response) => {
        const user = response.data.results[0];
        const newfullName = `${user.name.first} ${user.name.last}`;
        this.setState({
          user: user,
          fullName: newfullName,
          img: user.picture.large,
          activeTab: "Contact",
        });
      })
      .catch((error) => {
        console.log("Error fetching user data:", error);
        this.setState({ user: null, fullName: "Error Loading User", img: "" });
      });
  };

  handleTabChange = (tabName) => {
    this.setState({ activeTab: tabName });
  };

  render() {
    const { fullName, img, user, activeTab } = this.state;
    if (!user) {
      return (
        <div className="app flex justify-center items-center h-screen text-xl font-semibold">
          Loading user data...
        </div>
      );
    }

    return (
      <div className="app">
        <div className="container">
          <div className="card">
            <div className="row">
              <img src={img} alt={fullName} className="profilePicture" />
            </div>
            <div className="row">
              <h2 className="profilename">{fullName}</h2>
            </div>
            <div className="card-container card-row">
              <div className="left-card col">
                <div
                  className={`custom-leftbutton ${
                    activeTab === "Contact" ? "active" : ""
                  }`}
                  onClick={() => this.handleTabChange("Contact")}
                >
                  <p>Contact</p>
                </div>
                <div
                  className={`custom-leftbutton ${
                    activeTab === "Address" ? "active" : ""
                  }`}
                  onClick={() => this.handleTabChange("Address")}
                >
                  <p>Address</p>
                </div>
                <div
                  className={`custom-leftbutton ${
                    activeTab === "Account Details" ? "active" : ""
                  }`}
                  onClick={() => this.handleTabChange("Account Details")}
                >
                  <p>Acount Details</p>
                </div>
              </div>
              <RightContent user={user} activeTab={activeTab} />
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default App;
