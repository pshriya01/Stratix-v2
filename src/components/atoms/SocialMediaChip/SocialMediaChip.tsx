import { Chip, ChipProps } from '@mui/material';
import { styled } from '@mui/material/styles';
import Image from 'next/image';

const StyledChip = styled(Chip)(({ theme }) => ({
  backgroundColor: '#FFF',
  border: '1px solid #000',
  borderRadius: '8px',
  padding: '4px',
  height: 'auto',
  '& .MuiChip-label': {
    color: '#1E002B',
    fontSize: '12px',
    fontWeight: 400,
    fontFamily: 'Poppins, -apple-system, Roboto, Helvetica, sans-serif',
    padding: '0 4px'
  },
  '& .MuiChip-icon': {
    margin: 0,
    width: '18px',
    height: '18px'
  },
  boxShadow: '0 -1px 1px 0 rgba(30, 0, 43, 0.05), 0 2px 3px 0 rgba(30, 0, 43, 0.16)'
}));

type SocialPlatform = 'x' | 'youtube' | 'facebook' | 'instagram' | 'tiktok';

const platformConfig = {
  x: {
    borderColor: '#000',
    icon: '/images/x-icon.png'
  },
  youtube: {
    borderColor: '#F00',
    icon: '/images/youtube-icon.png'
  },
  facebook: {
    borderColor: '#0080FF',
    icon: '/images/facebook-icon.png'
  },
  instagram: {
    borderColor: '#EEBA3D',
    icon: '/images/instagram-icon.png'
  },
  tiktok: {
    borderColor: '#020202',
    icon: '/images/tiktok-icon.png'
  }
};

export interface SocialMediaChipProps extends Omit<ChipProps, 'label'> {
  platform: SocialPlatform;
  count: string | number;
}

export default function SocialMediaChip({ platform, count, ...props }: SocialMediaChipProps) {
  const config = platformConfig[platform];
  
  return (
    <StyledChip
      icon={
        <Image
          src={config.icon}
          alt={`${platform} icon`}
          width={18}
          height={18}
        />
      }
      label={count}
      sx={{
        borderColor: config.borderColor
      }}
      {...props}
    />
  );
}
