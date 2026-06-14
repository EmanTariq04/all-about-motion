"use client";
import styles from "./page.module.scss";
import TextDipserse from "./components/TextDisperse";

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.body}>
        <div className="introLine">
          {/* <p>eman</p> */}
          {/* <p>Smith</p> */}
        </div>

        <div className="introLine">
          {/* <p>Develope</p>
          <p>&</p> */}
        </div>

        <div className="introLine">
          {/* <p>Create</p>
          <p>Web</p> */}
        </div>

        <TextDipserse>
          <p>1234567890</p>
        </TextDipserse>

        <TextDipserse>
          <p>111213141516</p>
        </TextDipserse>

        <TextDipserse>
          <p>212223242526</p>
        </TextDipserse>
      </div>
    </main>
  );
}
