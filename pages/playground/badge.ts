import type { GetServerSideProps } from 'next'

export const getServerSideProps: GetServerSideProps = async () => ({
  redirect: {
    destination: '/#identity',
    permanent: true,
  },
})

const BadgeRedirect: React.FC = () => null
export default BadgeRedirect
