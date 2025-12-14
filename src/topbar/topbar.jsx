import React from 'react';
import { observer } from 'mobx-react-lite';
import {
  Navbar,
  Alignment,
  AnchorButton,
  NavbarDivider,
  EditableText,
  Popover,
  Button,
} from '@blueprintjs/core';

import FaGithub from '@meronex/icons/fa/FaGithub';
import FaDiscord from '@meronex/icons/fa/FaDiscord';
import FaTwitter from '@meronex/icons/fa/FaTwitter';
import BiCodeBlock from '@meronex/icons/bi/BiCodeBlock';
import MdcCloudAlert from '@meronex/icons/mdc/MdcCloudAlert';
import MdcCloudCheck from '@meronex/icons/mdc/MdcCloudCheck';
import MdcCloudSync from '@meronex/icons/mdc/MdcCloudSync';
import styled from 'polotno/utils/styled';

import { useProject } from '../project';

import { FileMenu } from './file-menu';
import { DownloadButton } from './download-button';
import { PostProcessButton } from './post-process-button';
import { UserMenu } from './user-menu';
import { CloudWarning } from '../cloud-warning';

import FormaLogo from '../forma-logo.png';

const NavbarContainer = styled('div')`
  white-space: nowrap;
  background-color: var(--background-panel);
  border-bottom: 1px solid var(--border-color);
  height: 60px;
  display: flex;
  align-items: center;

  @media screen and (max-width: 500px) {
    overflow-x: auto;
    overflow-y: hidden;
    max-width: 100vw;
  }
`;

const NavInner = styled('div')`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 10px;

  @media screen and (max-width: 500px) {
    display: flex;
  }
`;

const LogoContainer = styled('div')`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 16px;
  color: var(--text-primary);
`;

const LogoText = styled('span')`
  font-weight: 600;
  font-size: 20px;
  letter-spacing: -0.5px;
`;

const StyledEditableText = styled(EditableText)`
  color: var(--text-primary);
  font-weight: 500;
  
  &:hover {
    background-color: var(--background-element);
    border-radius: 4px;
  }
`;

export default observer(({ store }) => {
  const project = useProject();

  return (
    <NavbarContainer className="bp5-navbar topbar">
      <NavInner>
        <Navbar.Group align={Alignment.LEFT}>
          <LogoContainer>
            <img src={FormaLogo} alt="Forma Logo" style={{ height: '32px' }} />
            <LogoText>
              Forma
            </LogoText>
          </LogoContainer>
          <NavbarDivider style={{ borderColor: 'var(--border-color)', height: '24px' }} />
          <FileMenu store={store} project={project} />
          <div
            style={{
              paddingLeft: '20px',
              maxWidth: '200px',
            }}
          >
            <StyledEditableText
              value={window.project.name}
              placeholder="Design name"
              onChange={(name) => {
                window.project.name = name;
                window.project.requestSave();
              }}
            />
          </div>
        </Navbar.Group>
        <Navbar.Group align={Alignment.RIGHT}>
          <AnchorButton
            href="https://polotno.com"
            target="_blank"
            minimal
            style={{ color: 'var(--text-secondary)' }}
          >
            For developers
          </AnchorButton>
          <NavbarDivider style={{ borderColor: 'var(--border-color)', height: '24px' }} />
          <PostProcessButton store={store} />
          <DownloadButton store={store} />
          <div style={{ marginLeft: '10px' }}>
            <UserMenu store={store} project={project} />
          </div>
        </Navbar.Group>
      </NavInner>
    </NavbarContainer>
  );
});
