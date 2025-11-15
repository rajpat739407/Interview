import java.util.*;

public class MERN {
    public static long minOperations(int[] arr) {
        Arrays.sort(arr);
        int n = arr.length;
        int median = arr[n / 2];
        long operations = 0;
        for (int x : arr) {
            operations += Math.abs(x - median);
        }
        return operations;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int T = sc.nextInt();
        while (T-- > 0) {
            int N = sc.nextInt();
            int[] arr = new int[N];
            for (int i = 0; i < N; i++) {
                arr[i] = sc.nextInt();
            }
            System.out.println(minOperations(arr));
        }
        sc.close();
    }
}
