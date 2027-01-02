export declare function createWriter(box: HTMLElement, pen: HTMLElement): {
    measure(): void;
    end: () => number;
    hide(): void;
    show(): void;
    draw(t: number): void;
};
