import React from "react";
import {
  Mail,
  Phone,
  Smartphone,
  MapPin,
  Building2,
  Landmark,
  Mailbox,
  User,
  KeyRound,
  Calendar,
} from "lucide-react";

const RightContent = ({ user, activeTab }) => {
  const renderContent = () => {
    switch (activeTab) {
      case "Contact":
        return (
          <>
            <div className="custom-rightcontent">
              <Mail />
              <p>{user.email}</p>
            </div>
            <div className="custom-rightcontent">
              <Phone />
              <p>{user.phone}</p>
            </div>
            <div className="custom-rightcontent">
              <Smartphone />
              <p>{user.cell}</p>
            </div>
          </>
        );
      case "Address":
        // 2. KONTEN ALAMAT
        return (
          <>
            <div className="custom-rightcontent">
              <MapPin />
              <p>
                {user.location.street.number} {user.location.street.name}
              </p>
            </div>
            <div className="custom-rightcontent">
              <Building2 />
              <p>{user.location.city}</p>
            </div>
            <div className="custom-rightcontent">
              <Landmark />
              <p>
                {user.location.state}, {user.location.country}
              </p>
            </div>
            <div className="custom-rightcontent">
              <Mailbox />
              <p>{user.location.postcode}</p>
            </div>
          </>
        );
      case "Account Details":
        return (
          <>
            <div className="custom-rightcontent">
              <User />
              <p>username</p>
              <p>:</p>
              <p>{user.login.username}</p>
            </div>
            <div className="custom-rightcontent">
              <KeyRound />
              <p>password</p>
              <p>:</p>
              <p>{user.login.password}</p>
            </div>
            <div className="custom-rightcontent">
              <Calendar />
              <p>Join</p>
              <p>:</p>
              <p>{user.registered.date}</p>
            </div>
          </>
        );
      default:
        return <p>Pilih kategori dari menu kiri.</p>;
    }
  };

  return <div className="right-card col">{renderContent()}</div>;
};

export default RightContent;
