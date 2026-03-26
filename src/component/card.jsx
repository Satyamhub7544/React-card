import styles from "./card.module.css";
export let Card = (props) => {
  return (
    <div className={styles.card}>
      <div className={styles.img}>
        <img src={props.images}></img>
      </div>
      <h2>Image Name</h2>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dicta
        consequuntur, nam qui dolor sit nihil dolorum commodi.
      </p>
    </div>
  );
};
