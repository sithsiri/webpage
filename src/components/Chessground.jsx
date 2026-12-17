// adapted from https://github.com/react-chess/chessground
// just updated to use the newer chessground package and JSX instead of TSX

import { useEffect, useRef, useState } from 'react';
import { Chessground as ChessgroundApi } from '@lichess-org/chessground';

function Chessground({ width = 900, height = 900, config = {}, contained = false }) {
    const [api, setApi] = useState(null);

    const ref = useRef(null);

    useEffect(() => {
        if (ref && ref.current && !api) {
            const chessgroundApi = ChessgroundApi(ref.current, {
                animation: { enabled: true, duration: 200 },
                ...config,
            });
            setApi(chessgroundApi);
        } else if (ref && ref.current && api) {
            api.set(config);
        }
    }, [ref]);

    useEffect(() => {
        api?.set(config);
    }, [api, config]);

    return (
        <div style={{ height: contained ? '100%' : height, width: contained ? '100%' : width }}>
            <div ref={ref} style={{ height: '100%', width: '100%', display: 'table' }} />
        </div>
    );
}

export default Chessground
