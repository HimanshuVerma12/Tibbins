import { useQuery } from '@tanstack/react-query';
import { getClassDetails,getClassActivities } from './Service';

export const useClassDetails = () =>
  useQuery({
    queryKey: ['classDetails'],
    queryFn: getClassDetails,
    onSuccess: (data) => {
      console.log('Got class details:', data);
    },
    onError: (err) => {
      console.error('Error fetching class details:', err);
    },
  });

export const useClassActivities=(params)=>
 useQuery({
  queryKey: ['classActivities', params], // include params in key!
  queryFn: () => getClassActivities(params),
  // refetchInterval: 5000, // Refetch every 5 seconds
  onSuccess:(data)=>{
    console.log('Got class activity details:', data?.data);
  },
  onError:(err)=>{
    console.error('Error fetching class activities:', err);
  }
})
