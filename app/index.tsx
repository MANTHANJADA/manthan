// import MatchCard from "@/components/cards/MatchCard";
// import { FlatList, View } from "react-native";


// const data = [
//   { id: '1', title: 'Item One' },
//   { id: '2', title: 'Item Two' },
//   { id: '3', title: 'Item Three' },
// ];

// export default function Index() {
//   return (
//     <View className="w-full flex-1 items-center justify-center bg-white">

//       {/* <View className="w-full px-3"> */}
//         {/* <MatchCard /> */}

//         <FlatList 
//           className="w-full px-3 py-3 gap-4"
//           data={data}
//           keyExtractor={item => item.id}
//           renderItem={({item}) => {
//             return (
//               <MatchCard />
//             )
//           }}
//           ItemSeparatorComponent={() => <View className="h-4" />}
//         />

//       {/* </View> */}


//     </View>
//   );
// }






import MatchCard from '@/components/cards/MatchCard';
import FilterDrawer from '@/components/FilterDrawer';
import { Ionicons } from '@expo/vector-icons'; // For filter icon
import React, { useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { Drawer } from 'react-native-drawer-layout';
// import { ActivityIndicator } from 'react-native';
import api from '@/api';
import SnackBar from "@/components/SnackBar";
import Loader from '@/components/utility/Loader';
import { useEffect } from 'react';
import { Button } from 'react-native-paper';
import { useRouter } from 'expo-router';
// import { Styles } from 'react-native-paper/lib/typescript/components/List/utils';}


export default function Index() {

  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState({});

  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarType, setSnackbarType] = useState(""); // "error" or "success"

  const showSnackbar = (message: string, type = "") => {
    setSnackbarMessage(message);
    setSnackbarType(type);
    setSnackbarVisible(true);
  };

  const [loading, setLoading] = useState({
    loadingMatches: true,
    loadErr: false,
    text: "Loading Matches...",
  });

  const [allMatches, setAllMatches] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [results, setResults] = useState(0);

  useEffect(() => {
    setLoading((old) => {
      return { ...old, loadingMatches: true };
    });
    (async () => {
      try {

        const res = await api.post(`/viewAllMatch.php`, {
          ...filters,
          page: page,
        });
        if (res.data.status_code == 200) {
          setAllMatches(res.data.matches);
          // setTotalPages(res.data?.totalPages);
          // setResults(res.data?.result);
          setLoading((old) => {
            return { ...old, loadingMatches: false };
          });
        } else {
          // enqueueSnackbar("Something went wrong, refresh the page.", {
          //   variant: "error",
          // });
          showSnackbar("Something went wrong, refresh the page.", "error");
          setLoading((old) => {
            return { ...old, loadingMatches: false };
          });
        }
      } catch (error) {
        // enqueueSnackbar("Something went wrong, refresh the page.", {
        //   variant: "error",
        // });
        showSnackbar("Something went wrong, refresh the page.", "error");

        setLoading((old) => {
          return {
            ...old,
            loadingMatches: true,
            loadErr: true,
            text: "Error occured while loading matches,Please refresh the page.",
          };
        });
      }
    })();
  }, [JSON.stringify(filters)]);
  // }, [JSON.stringify(filters), page]);

  useEffect(() => {
    console.log(filters);
  }, [filters])

 
  return (
   
    <Drawer
      open={filterOpen}
      onOpen={() => setFilterOpen(true)}
      onClose={() => setFilterOpen(false)}
      drawerPosition="right"
      drawerStyle={{ width: '80%' }}
      renderDrawerContent={() => (
        <FilterDrawer
          filters={filters}
          setFilters={setFilters}
        />
      )}
    >

      {/* <TouchableOpacity
        // onPress={() => router.push(`/live-score/5656445`)}
        onPress={() => console.log('somethingf')}
      >
        <View style={{ height: 100, alignItems: 'center', justifyContent: 'center', backgroundColor: 'red' }}>
          <Text>
            Design
          </Text>
        </View>
      </TouchableOpacity> */}

      {
        loading.loadingMatches ? (
          <Loader isLoading={true} />

        ) : (

          <View className="w-full flex-1 bg-white relative">
            <FlatList
              className="w-full px-3 py-3"
              // data={data}
              data={allMatches}
              keyExtractor={item => item?._id?.['$oid']}
              renderItem={({ item }) => <MatchCard teamData={item} />}
              ItemSeparatorComponent={() => <View className="h-4" />}
            />

            {/* Floating Filter Button */}
            <TouchableOpacity
              onPress={() => setFilterOpen(true)}
              style={{
                position: 'absolute',
                bottom: 30,
                right: 20,
                backgroundColor: '#1e90ff',
                borderRadius: 50,
                padding: 16,
                elevation: 5,
              }}
            >
              <Ionicons name="funnel" size={24} color="white" />
            </TouchableOpacity>
          </View>

        )}


      <SnackBar
        snackbarVisible={snackbarVisible}
        setSnackbarVisible={setSnackbarVisible}
        snackbarType={snackbarType}
        snackbarMessage={snackbarMessage}
      />

    </Drawer>
    
    
  );

}
