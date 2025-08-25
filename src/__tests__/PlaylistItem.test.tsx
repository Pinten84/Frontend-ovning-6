import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import PlaylistItem, { PlaylistItemProps } from '../components/PlaylistItem';

describe('PlaylistItem', () => {
  const mockProps: PlaylistItemProps = {
    title: 'Test Song',
    artist: 'Test Artist',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=facearea&w=300&h=300',
    selected: false,
    onClick: jest.fn(),
  };

  it('renders title and artist', () => {
    render(<PlaylistItem {...mockProps} />);
    expect(screen.getByText('Test Song')).toBeInTheDocument();
    expect(screen.getByText('Test Artist')).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    render(<PlaylistItem {...mockProps} />);
    fireEvent.click(screen.getByText('Test Song'));
    expect(mockProps.onClick).toHaveBeenCalled();
  });
});
