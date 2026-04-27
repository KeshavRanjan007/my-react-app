import React from 'react';
import { render, screen } from '@testing-library/react';
import renderer from 'react-test-renderer';
import Button from './Button';

// Easy level test
test('renders button text', () => {
  render(<Button />);
  expect(screen.getByText('Submit')).toBeInTheDocument();
  console.log('Test Passed\nButton rendered successfully');
});

// Medium level test
test('snapshot test', () => {
  const tree = renderer.create(<Button />).toJSON();
  expect(tree).toMatchSnapshot();
  console.log('Snapshot created\nUI changes tracked successfully');
});
