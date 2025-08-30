import * as React from 'react';
import { Box, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

const SocialMediaButton = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '10px',
  width: '100%',
  borderRadius: '4px',
  border: '1px solid #755002',
  cursor: 'pointer',
  transition: 'background-color 0.2s ease',
  '&:hover': {
    backgroundColor: 'rgba(117, 80, 2, 0.04)',
  },
}));

const SocialMediaContent = styled(Box)(({ theme }) => ({
  display: 'flex',
  padding: '8px 0 8px 16px',
  alignItems: 'center',
  gap: '8px',
  width: '100%',
  borderRadius: '4px',
}));

export type SocialMediaLinkProps = {
  platform: string;
  icon: string;
  onClick?: () => void;
  connected?: boolean;
};

export default function SocialMediaLink({ 
  platform, 
  icon, 
  onClick, 
  connected = false 
}: SocialMediaLinkProps) {
  return (
    <SocialMediaButton onClick={onClick}>
      <SocialMediaContent>
        <Box
          component="img"
          src={icon}
          alt={platform}
          sx={{ width: '24px', height: '24px' }}
        />
        <Typography sx={{ color: '#755002', fontSize: '14px', flex: 1 }}>
          {connected ? `${platform} Connected` : `Link ${platform} Account`}
        </Typography>
        {connected && (
          <Box
            sx={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: '#4CAF50',
              marginRight: '16px',
            }}
          />
        )}
      </SocialMediaContent>
    </SocialMediaButton>
  );
}
