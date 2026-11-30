import type { GetServerSideProps } from 'next'

export const getServerSideProps: GetServerSideProps = async () => ({
  redirect: {
    destination: '/#identity',
    permanent: false,
  },
})

const BadgeRedirect: React.FC = () => null
export default BadgeRedirect
