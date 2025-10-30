declare const figma: any;
declare const __html__: string;
interface ShuffleMessage {
    type: 'shuffle';
    rows: number;
    cols: number;
}
interface AutoDetectMessage {
    type: 'autoDetect';
}
interface LayerOrderMessage {
    type: 'randomizeLayerOrder';
    orderType: 'random' | 'gridOrder';
    rows: number;
    cols: number;
}
interface ResultMessage {
    type: 'result';
    message: {
        success: boolean;
        text: string;
    };
}
declare function shuffleArray<T>(array: T[]): T[];
declare function getGridPosition(index: number, cols: number, cellWidth: number, cellHeight: number, spacing?: number, originX?: number, originY?: number): {
    x: number;
    y: number;
};
declare function shuffleGrid(rows: number, cols: number): {
    success: boolean;
    text: string;
};
declare function autoDetectGridSize(): {
    rows: number;
    cols: number;
    total: number;
};
declare function randomizeLayerOrder(orderType: 'random' | 'gridOrder', rows: number, cols: number): {
    success: boolean;
    text: string;
};
