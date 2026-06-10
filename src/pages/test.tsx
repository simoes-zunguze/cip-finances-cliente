import React from "react";

type MyProps = {
    // using `interface` is also ok
};
type MyState = {
    count: number; // like this
};
export default class Test extends React.Component<MyProps, MyState> {
    // state: MyState;

    constructor(props: MyProps) {
        super(props);
        this.state = {
            count: 5
        };
        this.inc = this.inc.bind(this);
        this.dec = this.dec.bind(this);
    }

    inc() {
        this.setState({ count: (this.state.count + 1) })
    }


    dec() {
        this.setState({ count: (this.state.count - 1) })
    }

    render() {
        return (
            <div>
                <button onClick={this.dec}>-</button>{this.state.count}
                <button onClick={this.inc}>+</button>
            </div>
        );
    }
}