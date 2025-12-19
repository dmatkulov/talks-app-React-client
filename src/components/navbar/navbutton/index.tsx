import React, { JSX } from 'react';
import { Button } from '@heroui/button';

interface Props {
  children: React.ReactNode;
  icon: JSX.Element;
  href: string
}
const NavButton: React.FC<Props> = ({children, href, icon}) => {
  return (
    <Button>

    </Button>
  );
};

export default NavButton;