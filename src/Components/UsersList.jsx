import React, { useContext, useState } from "react";
import { FluxContext } from "../Context/UserProvider";

import styles from "../styles/contactList.module.css";
import { VscEditSparkle } from "react-icons/vsc";
import { AiOutlineDelete } from "react-icons/ai";

const UsersList = ({ searchResult }) => {
  const { state, finded, dispatch } = useContext(FluxContext);
  const [deleteFlag, setDeleteFlag] = useState(false);
  const [editBtn, setEditBtn] = useState(false);

  const groupDeleteHandler = () => {
    const newState = state.filter((user) => !user.status);

    dispatch({ type: "DELETE_USERS", payload: newState });
  };

  const deleteHandler = (e, user) => {
    e.stopPropagation();
    user.status = true;
    groupDeleteHandler();
  };

  return (
    <>
      <h2 className={styles.title}>Contacts List</h2>
      <div className={styles.contactsList}>
        <div
          className={styles.Group_Delete}
          style={{ display: state.length ? "flex" : "none" }}
        >
          <button onClick={groupDeleteHandler}>Delete</button>
          <label htmlFor="Group_Delete">Delete Contacts by Group</label>
          <input
            type="checkbox"
            name="Group_Delete"
            onChange={() => setDeleteFlag((prevFlag) => !prevFlag)}
          />
        </div>
        {state.length && !searchResult ? (
          <div dir="rtl">
            {state.map((user, index) => (
              <div key={index} dir="rtl" className={styles.item}>
                <div>{user.firstName}</div>
                <div>{user.phoneNumber}</div>
                <div>{user.email}</div>
                <div
                  onClick={() => {
                    setEditBtn((prevState) => !prevState);
                  }}
                  className={styles.btn_container}
                >
                  {!editBtn && <VscEditSparkle />}
                  <button
                    onClick={(e) => deleteHandler(e, user)}
                    style={{ visibility: editBtn ? "visible" : "hidden" }}
                  >
                    {<AiOutlineDelete />}
                  </button>
                  <button
                    style={{ visibility: editBtn ? "visible" : "hidden" }}
                  >
                    {<VscEditSparkle />}
                  </button>
                </div>
                <input
                  type="checkbox"
                  onChange={() => (user.status = !user.status)}
                  style={{ display: deleteFlag ? "inline-block" : "none" }}
                />
              </div>
            ))}
          </div>
        ) : (
          <FindedList finded={finded} />
        )}
      </div>
    </>
  );
};

export default UsersList;

function FindedList({ finded }) {
  return (
    <>
      {finded.length ? (
        <div dir="rtl">
          {finded.map((user, index) => (
            <div key={index} dir="rtl" className={styles.item}>
              <div>{user.firstName}</div>
              <div>{user.phoneNumber}</div>
              <div>{user.email}</div>
              <button>{<VscEditSparkle />}</button>
            </div>
          ))}
        </div>
      ) : (
        <p>No contacts Yet...</p>
      )}
    </>
  );
}
