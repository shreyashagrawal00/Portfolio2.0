declare module 'gsap/SplitText' {
    export class SplitText {
        constructor(target: any, vars: any);
        chars: any[];
        lines: any[];
        words: any[];
        revert(): void;
        split: any;
    }
}

declare module 'gsap/ScrollSmoother' {
    export class ScrollSmoother {
        static create(vars: any): ScrollSmoother;
        static refresh(vars: any): void;
        scrollTop(value: number): void;
        paused(value: boolean): void;
        scrollTo(target: any, smooth?: boolean, position?: string): void;
    }
}

