import { useEffect } from "react";

// We define the 'Prop' we expect to receive from the parent
type ChildProps = {
  userId: number;
};

const UserChild = ({ userId }: ChildProps) => {
  useEffect(() => {
    // This runs whenever the Parent sends a NEW userId
    console.log("User changed to:", userId);
  }, [userId]); // React watches the 'Prop' instead of a local 'State'

  return (
    <div style={{ border: "1px dashed orange", padding: "10px", marginTop: "10px" }}>
      <p>Viewing profile for User ID: <strong>{userId}</strong></p>
    </div>
  );
};

export default UserChild;