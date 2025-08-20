import React, { Component } from 'react';

type ColorBoxProps = {
  color: string;
};

export default class ColorBox extends Component<ColorBoxProps> {
  render() {
    const { color } = this.props;

    const boxStyle: React.CSSProperties = {
      width: '200px',
      height: '200px',
      backgroundColor: color,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      fontWeight: 'bold',
      marginBottom: '10px',
    };

    return (
      <div>
        <div style={boxStyle}>Box</div>
        <p>Màu: {color}</p>
      </div>
    );
  }
}
