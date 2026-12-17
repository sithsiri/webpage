import Head from 'next/head';
import styles from '../styles/Home.module.css';
import nqueensstyles from '../styles/nqueens.module.css';
import Link from 'next/link';
import Chessground from "../components/Chessground";
import { useEffect, useState } from 'react';
// import Chessground from "@react-chess/chessground";

import "@lichess-org/chessground/assets/chessground.base.css";
import "@lichess-org/chessground/assets/chessground.brown.css";
import "@lichess-org/chessground/assets/chessground.cburnett.css";

export default function Home() {

  const [lastMove, setLastMove] = useState(['d4', 'e3'])

  useEffect(() => {
    let timeoutId;
    const intervalId = setInterval(() => {
      setLastMove([]);
      timeoutId = setTimeout(() => {
        setLastMove(['c3', 'd2']);
      }, 1000);
    }, 2000);

    return () => {
      clearInterval(intervalId);
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div className={styles.container}>
      <Head>
        <title>n-Queens Sithindu Sirisooriya</title>
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </Head>

      <main>
        <h1 className={styles.title}>
          My Life is the n-Queens Problem.
        </h1>

        <p className={styles.description}>
          Learn more about how to solve the n-Queens problem, and maybe you will get better at chess or computer science or artificial intelligence.<br></br>Or avoiding other people.
        </p>

        <div>
          <Chessground width={300} height={300} className={nqueensstyles.chessground} id="board" config={{

            fen: 'r2q2k1/1p6/p2p4/2pN1rp1/N1Pb2Q1/8/PP1B4/R6K b - - 2 25',
            lastMove: lastMove,

          }} />
        </div>

        {/* <div>
          basic board, default config
          <Chessground width={300} height={300} className={nqueensstyles.chessground} id="board-1" />
        </div>
        <div>
          board with a fen
          <Chessground width={300} height={300} className={nqueensstyles.chessground} id="board-2" config={
            {
              fen: 'r2q2k1/1p6/p2p4/2pN1rp1/N1Pb2Q1/8/PP1B4/R6K b - - 2 25',
            }
          } />
        </div>
        <div>
          board with fixed arrows + labels
          <Chessground width={300} height={300} className={nqueensstyles.chessground} id="board-3" config={{
            drawable: {
              autoShapes: [
                {
                  orig: 'a2',
                  dest: 'a6',
                  brush: 'green',
                  label: { text: 'A' },
                  // modifiers: {
                  //   hilite: true,
                  // },
                },
                {
                  orig: 'b2',
                  dest: 'b6',
                  brush: 'blue',
                  label: { text: 'B' },
                  modifiers: {
                    lineWidth: 6,
                  },
                },
                {
                  orig: 'c2',
                  dest: 'c4',
                  brush: 'red',
                  label: { text: 'C' },
                },
                {
                  orig: 'd2',
                  dest: 'd3',
                  brush: 'green',
                  label: { text: 'D' },
                },
                {
                  orig: 'f1',
                  dest: 'h3',
                  brush: 'blue',
                  label: { text: 'F' },
                },
                {
                  orig: 'g1',
                  dest: 'f3',
                  brush: 'yellow',
                  label: { text: 'E' },
                },
              ],
            },
          }} />
        </div>
        <div>
          board with coordinates on-square, ranks position left
          <Chessground width={300} height={300} className={nqueensstyles.chessground} id="board-4" config={{
            orientation: 'black',
            coordinatesOnSquares: true,
            ranksPosition: 'left',
          }} />
        </div>
        <div>
          board with coordinates on-square
          <Chessground width={300} height={300} className={nqueensstyles.chessground} id="board-5" config={{
            orientation: 'white',
            coordinatesOnSquares: true,
          }} />
        </div> */}
      </main>

      <footer>
        © 2025 Sithindu Sirisooriya <br></br> Free for any use. Probably can't hurt anyone with n-Queens
      </footer>

      <style jsx>{`
        main {
          padding: 5rem 0;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }
        footer {
          width: 100%;
          height: 100px;
          border-top: 1px solid #eaeaea;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        footer img {
          margin-left: 0.5rem;
        }
        footer a {
          display: flex;
          justify-content: center;
          align-items: center;
          text-decoration: none;
          color: inherit;
        }
        code {
          background: #fafafa;
          border-radius: 5px;
          padding: 0.75rem;
          font-size: 1.1rem;
          font-family:
            Menlo,
            Monaco,
            Lucida Console,
            Liberation Mono,
            DejaVu Sans Mono,
            Bitstream Vera Sans Mono,
            Courier New,
            monospace;
        }
      `}</style>

      <style jsx global>{`
        html,
        body {
          padding: 0;
          margin: 0;
          font-family:
            -apple-system,
            BlinkMacSystemFont,
            Segoe UI,
            Roboto,
            Oxygen,
            Ubuntu,
            Cantarell,
            Fira Sans,
            Droid Sans,
            Helvetica Neue,
            sans-serif;
        }
        * {
          box-sizing: border-box;
        }
      `}</style>
    </div>
  );
}
